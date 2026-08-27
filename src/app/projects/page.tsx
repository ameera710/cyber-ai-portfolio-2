import type { Metadata } from "next";
import { ProjectsPageContent } from "@/components/pages/ProjectsPageContent";

export const metadata: Metadata = { title: "Projects", description: "Cybersecurity, AI, web development, and full-stack project case studies." };

export default function ProjectsPage() { return <ProjectsPageContent />; }
