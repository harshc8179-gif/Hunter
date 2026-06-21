const CONTACT_EMAIL =
  process.env.CONTACT_EMAIL || "hustle8179@gmail.com";

type LeadPayload = Record<string, string>;

export async function sendLeadEmail(
  data: LeadPayload,
  subject: string
): Promise<{ ok: boolean; message: string }> {
  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_EMAIL)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...data,
          _subject: subject,
          _template: "table",
          _captcha: "false",
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        ok: false,
        message: result.message || "Failed to send message.",
      };
    }

    return { ok: true, message: "Message sent successfully." };
  } catch {
    return {
      ok: false,
      message: "Server error while sending message.",
    };
  }
}
