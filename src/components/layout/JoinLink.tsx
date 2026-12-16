"use client";

import Link from "next/link";
import { useSession } from "@/lib/sync/useSession";

/**
 * The slot "Today" used to hold. Signed out it is the way in: "Sign up",
 * pointing at the account page. Signed in it is "Today" again.
 */
export function useJoinLink(): { href: string; label: string; signedIn: boolean } {
  const { configured, ready, email } = useSession();
  const signedIn = !configured || (ready && Boolean(email));
  return signedIn
    ? { href: "/today", label: "Today", signedIn }
    : { href: "/account", label: "Sign up", signedIn };
}

/** Header entry: a quiet "Today" for members, an accented "Sign up" for everyone else. */
export function JoinLink({ className, accentClassName }: { className: string; accentClassName: string }) {
  const { href, label, signedIn } = useJoinLink();
  return (
    <Link href={href} className={signedIn ? className : accentClassName}>
      {label}
    </Link>
  );
}

/** Footer entry: "Create account" for visitors, "Account" for members. Both open /account. */
export function FooterAccountLink({ className }: { className: string }) {
  const { signedIn } = useJoinLink();
  return (
    <Link href="/account" className={className}>
      {signedIn ? "Account" : "Create account"}
    </Link>
  );
}
