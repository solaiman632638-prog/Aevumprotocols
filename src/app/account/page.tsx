import type { Metadata } from "next";
import { AccountPanel } from "@/components/sync/AccountPanel";

export const metadata: Metadata = {
  title: "Sign up or sign in",
  description: "Create a free Aevum account to save your goals, daily check-ins and peptide picks on every device.",
};

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ mode?: string }> }) {
  const mode = (await searchParams).mode === "login" ? "login" : "signup";
  // Keyed so following "Sign in" or "Sign up" while already here switches the form.
  return <AccountPanel key={mode} initialMode={mode} />;
}
