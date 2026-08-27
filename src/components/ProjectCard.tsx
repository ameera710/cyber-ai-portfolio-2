"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { localizeProject } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageProvider";
import { ui } from "@/i18n/ui";

export function ProjectCard({ project }: { project: Project }) {
  const { language } = useLanguage();
  const localized = localizeProject(project, language);
  const copy = ui[language];
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <Link href={`/projects/${localized.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-200 bg-slate-100">
          <Image src={localized.image ?? "/projects/project-placeholder.svg"} alt={`${localized.title} project preview`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-500 group-hover:scale-[1.02]" />
        </div>
        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap gap-2">
            {localized.category.map((category) => <span key={category} className="rounded-full bg-brand-navy/8 px-3 py-1 text-xs font-semibold text-brand-navy">{copy.categories[category]}</span>)}
          </div>
          <div className="mt-5 flex items-start justify-between gap-4">
            <h3 className="text-xl font-semibold tracking-tight text-brand-ink sm:text-2xl">{localized.title}</h3>
            <ArrowUpRight className={`mt-1 h-5 w-5 shrink-0 text-slate-400 transition group-hover:text-brand-gold ${language === "ar" ? "-rotate-90" : ""}`} />
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-600">{localized.shortDescription}</p>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-slate-500">{localized.technologies.slice(0, 5).map((tech) => <span key={tech}>{tech}</span>)}</div>
        </div>
      </Link>
    </article>
  );
}
