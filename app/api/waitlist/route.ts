import { NextResponse } from "next/server";
import { z } from "zod";

const Payload = z.object({
  email: z.string().trim().toLowerCase().email(),
});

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

  // For now: log it and return success.
  // TODO: replace with a real provider. Pick one and drop the stub.
  console.log("[waitlist] signup:", email);

  /* ---------- Formspree example ----------
  const formId = process.env.FORMSPREE_FORM_ID;
  if (formId) {
    const r = await fetch(`https://formspree.io/f/${formId}`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (!r.ok) {
      return NextResponse.json({ ok: false, error: "Try again in a sec." }, { status: 502 });
    }
  }
  */

  /* ---------- ConvertKit example ----------
  const apiKey = process.env.CONVERTKIT_API_KEY;
  const formId = process.env.CONVERTKIT_FORM_ID;
  if (apiKey && formId) {
    const r = await fetch(`https://api.convertkit.com/v3/forms/${formId}/subscribe`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ api_key: apiKey, email }),
    });
    if (!r.ok) {
      return NextResponse.json({ ok: false, error: "Try again in a sec." }, { status: 502 });
    }
  }
  */

  return NextResponse.json({ ok: true });
}
