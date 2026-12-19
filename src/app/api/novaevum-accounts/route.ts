import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { createClient, type User } from "@supabase/supabase-js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
/** Shared with the NovaEvum deployment, where it is AEVUM_CODE_SECRET. */
const secret = process.env.NOVAEVUM_CODE_SECRET?.trim();

/** One account as NovaEvum's admin Accounts page lists it. */
export type SharedAccount = {
  id: string;
  email: string | null;
  name: string | null;
  joined: string;
  confirmed: boolean;
  lastSignIn: string | null;
  /** Made on aevumperformance.ca (signup source or an Aevum profile). */
  aevum: boolean;
};

function sameSecret(given: string, expected: string): boolean {
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

/**
 * Every Aevum account, for the admin Accounts page on novaevum.ca
 * (2026-12-19, on instruction: one account list for both sites, marked by
 * where each was made). Server to server only: NovaEvum calls it with the
 * secret the two deployments already share for member codes. Nothing here
 * is public, and the privacy page says the operator sees accounts from both.
 */
export async function GET(request: Request) {
  if (!url || !serviceKey || !secret) return NextResponse.json({ error: "setup" }, { status: 503 });
  const given = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  if (!given || !sameSecret(given, secret)) return NextResponse.json({ error: "forbidden" }, { status: 401 });

  const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const users: User[] = [];
  for (let page = 1; ; page++) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) return NextResponse.json({ error: "read" }, { status: 500 });
    users.push(...data.users);
    if (data.users.length < 1000) break;
  }
  const { data: profiles } = await admin.from("aevum_profiles").select("user_id");
  const aevumIds = new Set((profiles ?? []).map((row: { user_id: string }) => row.user_id));

  const accounts: SharedAccount[] = users.map((user) => {
    const name = user.user_metadata?.full_name;
    return {
      id: user.id,
      email: user.email ?? null,
      name: typeof name === "string" && name.trim() ? name.trim() : null,
      joined: user.created_at,
      confirmed: Boolean(user.email_confirmed_at),
      lastSignIn: user.last_sign_in_at ?? null,
      aevum: user.user_metadata?.signup_source === "aevum" || aevumIds.has(user.id),
    };
  });

  return NextResponse.json({ accounts }, { headers: { "cache-control": "no-store" } });
}
