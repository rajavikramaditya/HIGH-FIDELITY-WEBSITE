import type { Metadata } from "next";
import ServicesPage from "./ServicesPage";

export const metadata: Metadata = {
  title: "Services — Merakk Studios",
  description:
    "Architecture, interiors and landscape — and the planning, building and finishing in between. Take one service, or all of them with one team.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return <ServicesPage />;
}
