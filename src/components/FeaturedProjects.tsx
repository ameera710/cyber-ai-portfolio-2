"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { projects } from "@/data/projects";
import { Reveal } from "./animations/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";

export function FeaturedProjects() {
  const { language } = useLanguage();
  const ar = language === "ar";
  const featured = projects.filter((project) => project.featured);
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow={ar ? "أعمال مختارة" : "Featured Work"} title={ar ? "مشاريع مبنية حول احتياجات حقيقية للمنتج والأمان." : "Projects built around real product and security concerns."} />
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:underline">{ar ? "كل المشاريع" : "All projects"} <ArrowRight className={`h-4 w-4 ${ar ? "rotate-180" : ""}`} /></Link>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">{featured.map((project, index) => <Reveal key={project.slug} delay={index * 0.08}><ProjectCard project={project} /></Reveal>)}</div>
      </Container>
    </section>
  );
}
