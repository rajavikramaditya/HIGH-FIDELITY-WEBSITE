import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "./ProjectDetail";
import { getNextProject, getProject, projects } from "@/lib/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — Merakk Studios`,
    description: project.statement,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} — Merakk Studios`,
      description: project.statement,
      images: [{ url: project.cover }],
    },
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectDetail project={project} next={getNextProject(slug)} />;
}
