import type { Metadata } from "next";
import StudioPage from "./StudioPage";

export const metadata: Metadata = {
  title: "Studio — Merakk Studios",
  description:
    "A multidisciplinary design studio in Agra working across architecture, interior design and landscape — founded by three architects.",
  alternates: { canonical: "/studio" },
};

export default function Page() {
  return <StudioPage />;
}
