type FormPayload = Record<string, string>;

export async function submitForm(
  data: FormPayload,
  endpoint: "/api/contact" | "/api/newsletter"
): Promise<{ ok: boolean; message: string }> {
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        ok: false,
        message: result.message || "Something went wrong. Please try again.",
      };
    }

    return { ok: true, message: result.message || "Submitted successfully." };
  } catch {
    return {
      ok: false,
      message: "Network error. Please check your connection and try again.",
    };
  }
}

export async function submitContactForm(data: {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}) {
  return submitForm(data, "/api/contact");
}

export async function submitNewsletter(email: string) {
  return submitForm({ email }, "/api/newsletter");
}
