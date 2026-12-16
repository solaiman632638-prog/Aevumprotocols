"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthFlow } from "@/components/sync/AuthFlow";
import { JoinPage } from "@/components/sync/JoinPage";
import { NovaEvumCode } from "@/components/sync/NovaEvumCode";
import { syncClient } from "@/lib/sync/client";
import { friendly, MIN_PASSWORD } from "@/lib/sync/errors";
import { syncNow } from "@/lib/sync/sync";
import { useSession } from "@/lib/sync/useSession";

type Status = { tone: "ok" | "error"; text: string } | null;
type Mode = "signup" | "login" | "link" | "reset";

const field = "w-full rounded-xl border border-rule bg-paper px-3 py-2.5 text-sm outline-none focus:border-pine";
const card = "rounded-3xl border border-rule bg-sheet p-6 sm:p-8";
const textLink = "text-pine-deep underline decoration-rule underline-offset-2";

/** `initialMode` comes from ?mode=login on "Sign in" links; everything else starts on sign-up. */
export function AccountPanel({ initialMode = "signup" }: { initialMode?: "signup" | "login" }) {
  const session = useSession();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  const redirectTo = () => `${window.location.origin}/account`;

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const supabase = syncClient();
    if (!supabase) return;
    const address = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(address)) return setStatus({ tone: "error", text: "Enter a valid email address." });

    setBusy(true);
    setStatus(null);
    try {
      if (mode === "link") {
        const { error } = await supabase.auth.signInWithOtp({
          email: address,
          options: { emailRedirectTo: `${window.location.origin}/dashboard` },
        });
        if (error) throw error;
        setStatus({ tone: "ok", text: `Check ${address} for a sign-in link. Open it on this device.` });
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(address, { redirectTo: redirectTo() });
        if (error) throw error;
        setStatus({ tone: "ok", text: `If there is an account for ${address}, a reset link is on its way.` });
      }
    } catch (error) {
      setStatus({ tone: "error", text: friendly(error instanceof Error ? error.message : "Something went wrong.") });
    } finally {
      setBusy(false);
    }
  }

  async function setRecoveredPassword(event: React.FormEvent) {
    event.preventDefault();
    if (newPassword.length < MIN_PASSWORD) {
      return setStatus({ tone: "error", text: `Passwords are at least ${MIN_PASSWORD} characters.` });
    }
    setBusy(true);
    const { error } = await syncClient()!.auth.updateUser({ password: newPassword });
    setBusy(false);
    setNewPassword("");
    setStatus(error ? { tone: "error", text: friendly(error.message) } : { tone: "ok", text: "Password updated. You're signed in." });
  }

  async function runSync() {
    setBusy(true);
    const result = await syncNow();
    setBusy(false);
    setStatus(result.ok ? { tone: "ok", text: "Synced. This device and your account match." } : { tone: "error", text: result.message ?? "Sync failed." });
  }

  async function signOut() {
    await syncClient()?.auth.signOut();
    setStatus({ tone: "ok", text: "Signed out. Your data on this device is still here." });
  }

  // Blank while the session loads, so visitors never see a flash of the signed-in layout.
  if (!session.ready) return <div className="min-h-[80vh]" aria-busy="true" />;

  const statusLine = status ? (
    <p role="status" className={`mt-4 rounded-2xl border px-4 py-3 text-sm ${status.tone === "error" ? "border-warn/30 bg-warn-tint text-warn" : "border-rule bg-sheet text-mute"}`}>
      {status.text}
    </p>
  ) : null;

  if (!session.configured) {
    return (
      <Frame>
        <section className={card}>
          <h2 className="font-display text-3xl font-light tracking-[-0.03em]">Accounts are coming soon</h2>
          <p className="mt-3 max-w-prose text-mute">
            For now everything you enter is saved in this browser only, and
            never leaves this device.
          </p>
        </section>
      </Frame>
    );
  }

  if (session.email && session.recovering) {
    return (
      <Frame>
        <section className={card}>
          <h2 className="font-display text-3xl font-light tracking-[-0.03em]">Set a new password</h2>
          <form onSubmit={setRecoveredPassword} className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row sm:items-end" noValidate>
            <div className="flex-1">
              <label htmlFor="new-password" className="mb-1.5 block text-sm">New password</label>
              <input id="new-password" type="password" autoComplete="new-password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className={field} />
            </div>
            <button type="submit" disabled={busy} className="btn-primary disabled:opacity-50">Save</button>
          </form>
        </section>
        {statusLine}
      </Frame>
    );
  }

  if (session.email) {
    return (
      <Frame>
        <section className={card}>
          <p className="eyebrow">Signed in as {session.email}</p>
          <h2 className="mt-2 font-display text-3xl font-light tracking-[-0.03em]">
            {session.isNew ? "Welcome" : "Welcome back"}
            {session.name ? `, ${session.name}` : ""}
          </h2>
          <p className="mt-3 max-w-prose text-mute">
            Your profile, goals, and every check-in are saved to your account and
            sync automatically. Log in with the same email on any phone or
            computer to pick up where you left off.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/today" className="btn-primary">Open Today</Link>
            <Link href="/dashboard" className="btn-secondary">Dashboard</Link>
            <button type="button" onClick={runSync} disabled={busy} className="btn-secondary disabled:opacity-50">
              {busy ? "Working…" : "Sync now"}
            </button>
            <button type="button" onClick={signOut} className="btn-secondary">Sign out</button>
          </div>
        </section>
        <NovaEvumCode />
        {statusLine}
      </Frame>
    );
  }

  return (
    <JoinPage mode={mode === "signup" ? "signup" : "login"}>
      {mode === "signup" || mode === "login" ? (
        <AuthFlow
          mode={mode}
          onModeChange={(next) => {
            setMode(next);
            setStatus(null);
          }}
          onRecover={() => {
            setMode("reset");
            setStatus(null);
          }}
          onMagicLink={() => {
            setMode("link");
            setStatus(null);
          }}
          onStatus={setStatus}
        />
      ) : (
        <section className="rounded-3xl border border-rule bg-sheet p-6 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.25)] sm:p-8">
          <h2 className="font-display text-2xl font-light tracking-[-0.03em]">
            {mode === "reset" ? "Reset your password" : "Email me a sign-in link"}
          </h2>
          <p className="mt-2 text-sm text-mute">
            {mode === "reset"
              ? "Enter your email and we'll send you a link to choose a new password."
              : "No password needed: we'll email you a link that signs you in."}
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="account-email" className="mb-1.5 block text-sm">Email</label>
              <input id="account-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
            </div>
            <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-50">
              {busy ? "Working…" : mode === "link" ? "Email me a link" : "Send reset link"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-mute">
            <button type="button" className={textLink} onClick={() => setMode("login")}>Back to log in</button>
          </p>
        </section>
      )}
      {statusLine}
    </JoinPage>
  );
}

/** Layout for the signed-in and edge states, which keep the plain account page. */
function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-5xl font-light leading-[0.95] tracking-[-0.035em] sm:text-7xl">Account</h1>
      <div className="mt-10">{children}</div>
    </div>
  );
}
