import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { storeHome } from "@/lib/data/protocols";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
/** Shared with the NovaEvum deployment, where it is AEVUM_CODE_SECRET. */
const secret = process.env.NOVAEVUM_CODE_SECRET?.trim();

export type MemberCode = { code: string; percentOff: number; spent: boolean };

/**
 * The signed-in member's NovaEvum discount code.
 *
 * NovaEvum mints and stores it (one per account, one use, 10% off) and hands
 * the same code back on every later call. Only the account id is sent.
 */
export async function GET(request: Request) {
  if (!url || !anonKey || !secret) return NextResponse.json({ error: "setup" }, { status: 503 });

  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return NextResponse.json({ error: "signed-out" }, { status: 401 });
  const { data } = await createClient(url, anonKey).auth.getUser(token);
  if (!data.user) return NextResponse.json({ error: "signed-out" }, { status: 401 });

  try {
    const res = await fetch(`${storeHome}/api/aevum-code`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${secret}` },
      body: JSON.stringify({ account: data.user.id }),
      cache: "no-store",
    });
    if (!res.ok) return NextResponse.json({ error: "store" }, { status: 502 });
    const body = (await res.json()) as MemberCode;
    return NextResponse.json({ code: body.code, percentOff: body.percentOff, spent: body.spent } satisfies MemberCode);
  } catch {
    return NextResponse.json({ error: "store" }, { status: 502 });
  }
}
