import { NextResponse } from "next/server";
import { sendLeadEmail } from "@/lib/send-lead-email";
import { siteConfig } from "@/lib/site-config";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email?.trim()) {
      return NextResponse.json(
        { ok: false, message: "Email is required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const result = await sendLeadEmail(
      {
        email: String(email).trim(),
        message: "Newsletter subscription request",
      },
      `Newsletter signup — ${siteConfig.name}`
    );

    if (!result.ok) {
      return NextResponse.json({ ok: false, message: result.message }, { status: 502 });
    }

    return NextResponse.json({ ok: true, message: result.message });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request." },
      { status: 400 }
    );
  }
}
