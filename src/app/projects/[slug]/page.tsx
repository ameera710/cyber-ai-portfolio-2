import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailClient } from "@/components/pages/ProjectDetailClient";
import { getProjectBySlug, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: "Project not found" };
  return { title: project.title, description: project.shortDescription };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  if (!getProjectBySlug(params.slug)) notFound();
  return <ProjectDetailClient slug={params.slug} />;
}
