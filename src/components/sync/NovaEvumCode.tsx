"use client";

import { useEffect, useState } from "react";
import type { MemberCode } from "@/app/api/novaevum-code/route";
import { storeHome } from "@/lib/data/protocols";
import { syncClient } from "@/lib/sync/client";

/**
 * The member's personal NovaEvum code, minted by the store on first view.
 * Shows nothing until it arrives, and nothing at all if the store can't be reached.
 */
export function NovaEvumCode() {
  const [code, setCode] = useState<MemberCode | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let live = true;
    void (async () => {
      const { data } = (await syncClient()?.auth.getSession()) ?? { data: { session: null } };
      const token = data.session?.access_token;
      if (!token) return;
      const res = await fetch("/api/novaevum-code", { headers: { authorization: `Bearer ${token}` } }).catch(() => null);
      if (!res?.ok) return;
      const body = (await res.json()) as MemberCode;
      if (live && body.code) setCode(body);
    })();
    return () => {
      live = false;
    };
  }, []);

  if (!code) return null;

  async function copy() {
    await navigator.clipboard?.writeText(code!.code).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="mt-6 rounded-3xl bg-ink p-6 text-white sm:p-8">
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-emerald-300">Member perk</p>
      <h2 className="mt-2 text-2xl font-semibold leading-tight">
        {code.spent ? "Your NovaEvum code has been used" : `${code.percentOff}% off your first NovaEvum order`}
      </h2>
      <p className="mt-2 max-w-prose text-sm text-white/65">
        {code.spent
          ? "Thanks for ordering. This code was one use and has now been redeemed."
          : "Your personal code, made just for your account. Enter it at checkout. It works once."}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span
          className={`rounded-xl border border-dashed border-white/40 px-4 py-2.5 font-mono text-lg tracking-[0.12em] ${code.spent ? "text-white/45 line-through" : ""}`}
        >
          {code.code}
        </span>
        {!code.spent && (
          <>
            <button
              type="button"
              onClick={copy}
              className="inline-flex h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-ink hover:bg-emerald-100"
            >
              {copied ? "Copied" : "Copy code"}
            </button>
            <a
              href={`${storeHome}/shop`}
              target="_blank"
              rel="noopener"
              className="text-sm font-medium text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white"
            >
              Shop NovaEvum ↗
            </a>
          </>
        )}
      </div>
    </section>
  );
}
