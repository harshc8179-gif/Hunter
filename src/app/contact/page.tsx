import type { Metadata } from "next";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Hunter.AI for a free AI automation consultation. Book a call or send us a message.",
};

export default function ContactPage() {
  return <ContactForm />;
}
