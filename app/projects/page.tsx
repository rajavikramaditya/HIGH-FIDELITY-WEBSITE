import type { Metadata } from "next";
import ProjectsPage from "./ProjectsPage";

export const metadata: Metadata = {
  title: "Projects — Merakk Studios",
  description:
    "Homes, restaurants, resorts and public parks — designed in Agra, built across India, the US and Africa.",
  alternates: { canonical: "/projects" },
};

export default function Page() {
  return <ProjectsPage />;
}
