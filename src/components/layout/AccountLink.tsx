"use client";

import Link from "next/link";
import { useSession } from "@/lib/sync/useSession";

/**
 * Nav entry: "Dashboard" once signed in. Signed out it shows nothing, because
 * "Log in" (JoinLink) is the single way in, as on novaevum.ca.
 */
export function AccountLink({ className }: { className: string }) {
  const { configured, ready, email } = useSession();
  if (configured && (!ready || !email)) return null;
  return (
    <Link href="/dashboard" className={className}>
      Dashboard
    </Link>
  );
}
