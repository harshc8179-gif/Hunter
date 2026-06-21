import { NextResponse } from "next/server";
import { sendLeadEmail } from "@/lib/send-lead-email";
import { siteConfig } from "@/lib/site-config";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, company, email, phone, message } = body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { ok: false, message: "Name, email, and project details are required." },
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
        name: String(name).trim(),
        company: String(company || "—").trim(),
        email: String(email).trim(),
        phone: String(phone || "—").trim(),
        message: String(message).trim(),
      },
      `New contact form — ${siteConfig.name}`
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
