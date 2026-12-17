import type { Metadata } from "next";
import ContactPage from "./ContactPage";

export const metadata: Metadata = {
  title: "Contact — Merakk Studios",
  description:
    "Tell us about your site, your budget and your timeline. First consultation is free — call, WhatsApp or write to the studio in Agra.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <ContactPage />;
}
