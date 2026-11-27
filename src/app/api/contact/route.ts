import { NextResponse } from "next/server";

import { contactSchema } from "@/lib/schema";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  const { name, email, message, website } = parsed.data;

  // Honeypot filled in → almost certainly a bot. Pretend success, do nothing.
  if (website) {
    return NextResponse.json({ ok: true });
  }

  // TODO: plug in your email provider here (Resend, Nodemailer, SendGrid…) or save to a database.
  console.log("[contact] new enquiry", { name, email, message });

  return NextResponse.json({ ok: true });
}
