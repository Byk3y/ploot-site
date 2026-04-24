import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase";

export const runtime = "nodejs";

const Payload = z.object({
  email: z.string().trim().toLowerCase().email(),
});

function clientIp(req: Request): string | null {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0]?.trim() ?? null;
  return req.headers.get("x-real-ip");
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON." },
      { status: 400 }
    );
  }

  const parsed = Payload.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "That email doesn't look right." },
      { status: 400 }
    );
  }

  const { email } = parsed.data;
  const supabase = getSupabaseAdmin();

  const { error } = await supabase.from("waitlist_signups").insert({
    email,
    source: "site",
    referrer: req.headers.get("referer"),
    user_agent: req.headers.get("user-agent"),
    ip: clientIp(req),
  });

  if (error) {
    // Postgres unique-violation: idempotent success — they're already on the list.
    if (error.code === "23505") {
      return NextResponse.json({ ok: true, alreadyOnList: true });
    }
    console.error("[waitlist] insert failed:", error);
    return NextResponse.json(
      { ok: false, error: "Couldn't save that — try again in a sec." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
