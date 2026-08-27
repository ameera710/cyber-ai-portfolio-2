"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, ShieldCheck } from "lucide-react";
import { Container } from "@/components/Container";
import { ProjectCard } from "@/components/ProjectCard";
import { getProjectBySlug, localizeProject, projects } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageProvider";
import { ui } from "@/i18n/ui";

function isRealUrl(value?: string) {
  return Boolean(value && !value.startsWith("[") && /^https?:\/\//.test(value));
}

export function ProjectDetailClient({ slug }: { slug: string }) {
  const { language } = useLanguage();
  const baseProject = getProjectBySlug(slug);
  if (!baseProject) return null;

  const project = localizeProject(baseProject, language);
  const ar = language === "ar";
  const copy = ui[language];
  const related = projects.filter((item) => item.slug !== baseProject.slug && item.category.some((category) => baseProject.category.includes(category))).slice(0, 2);
  const labels = ar ? {
    overview: "نظرة عامة على المشروع",
    role: "دوري",
    technologies: "التقنيات",
    features: "المميزات",
    security: "الأمان",
    screenshots: "صور المشروع",
    caseStudy: "دراسة الحالة",
    problem: "المشكلة",
    solution: "الحل",
    architecture: "البنية التقنية",
    challenges: "التحديات",
    future: "التحسينات المستقبلية",
    related: "مشاريع ذات صلة",
    addRole: "[أضف دورك الموثق]",
    addContent: "[أضف محتوى موثقًا]",
  } : {
    overview: "Project Overview",
    role: "My Role",
    technologies: "Technologies",
    features: "Features",
    security: "Security",
    screenshots: "Screenshots",
    caseStudy: "Case Study",
    problem: "Problem",
    solution: "Solution",
    architecture: "Architecture",
    challenges: "Challenges",
    future: "Future Improvements",
    related: "Related Projects",
    addRole: "[ADD VERIFIED ROLE]",
    addContent: "[ADD VERIFIED CONTENT]",
  };

  const caseItems = [
    [labels.problem, project.caseStudy?.problem],
    [labels.solution, project.caseStudy?.solution],
    [labels.architecture, project.caseStudy?.architecture],
    [labels.security, project.caseStudy?.security],
    [labels.challenges, project.caseStudy?.challenges],
    [labels.future, project.caseStudy?.futureImprovements],
  ];

  return (
    <div className="pb-20">
      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <Container>
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-navy"><ArrowLeft className={`h-4 w-4 ${ar ? "rotate-180" : ""}`} /> {copy.common.backToProjects}</Link>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.02fr_.98fr] lg:items-center">
            <div>
              <div className="flex flex-wrap gap-2">{project.category.map((category) => <span key={category} className="rounded-full bg-brand-navy/8 px-3 py-1 text-xs font-semibold text-brand-navy">{copy.categories[category]}</span>)}</div>
              <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-brand-ink sm:text-5xl">{project.title}</h1>
              <p className="mt-5 text-lg leading-8 text-slate-600">{project.description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                {isRealUrl(project.githubUrl) ? <a href={project.githubUrl} className="inline-flex items-center gap-2 rounded-xl bg-brand-navy px-4 py-3 text-sm font-semibold text-white"><Github className="h-4 w-4" /> GitHub</a> : null}
                {isRealUrl(project.liveUrl) ? <a href={project.liveUrl} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold"><ExternalLink className="h-4 w-4" /> {copy.common.liveDemo}</a> : null}
              </div>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-soft"><Image src={project.image ?? "/projects/project-placeholder.svg"} alt={`${project.title} preview`} fill sizes="(max-width: 1024px) 100vw, 50vw" priority className="object-cover" /></div>
          </div>
        </Container>
      </section>

      <Container className="pt-14 sm:pt-16">
        {project.sourceNote ? <div className="mb-10 rounded-2xl border border-brand-gold/30 bg-brand-gold/10 p-5 text-sm leading-7 text-slate-700"><strong className="text-brand-ink">{copy.common.sourceNote}:</strong> {project.sourceNote}</div> : null}
        <div className="grid gap-6 lg:grid-cols-3">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2"><h2 className="text-2xl font-semibold text-brand-ink">{labels.overview}</h2><p className="mt-4 leading-8 text-slate-600">{project.shortDescription}</p><p className="mt-5 text-sm font-semibold text-brand-ink">{labels.role}</p><p className="mt-2 text-sm leading-7 text-slate-600">{project.role ?? labels.addRole}</p></article>
          <article className="rounded-2xl border border-slate-200 bg-brand-ink p-6 text-white"><h2 className="text-lg font-semibold">{labels.technologies}</h2><div className="mt-4 flex flex-wrap gap-2">{project.technologies.map((tech) => <span key={tech} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs text-slate-200">{tech}</span>)}</div></article>
        </div>

        <section className="mt-12"><h2 className="text-2xl font-semibold text-brand-ink">{labels.features}</h2><div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{project.features.map((feature) => <div key={feature} className="rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm font-medium text-slate-700">{feature}</div>)}</div></section>

        {project.securityHighlights?.length ? <section className="mt-12 rounded-3xl border border-brand-navy/15 bg-brand-navy/[0.035] p-6 sm:p-8"><div className="flex items-center gap-3"><ShieldCheck className="h-6 w-6 text-brand-gold" /><h2 className="text-2xl font-semibold text-brand-ink">{labels.security}</h2></div><div className="mt-5 grid gap-3 md:grid-cols-2">{project.securityHighlights.map((item) => <div key={item} className="rounded-xl border border-brand-navy/10 bg-white px-4 py-3 text-sm text-slate-700">{item}</div>)}</div></section> : null}

        {project.screenshots?.length ? <section className="mt-12"><h2 className="text-2xl font-semibold text-brand-ink">{labels.screenshots}</h2><div className="mt-5 grid gap-5 md:grid-cols-2">{project.screenshots.map((shot) => <figure key={shot.src} className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><div className="relative aspect-[16/10] bg-slate-100"><Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div><figcaption className="border-t border-slate-200 p-4 text-sm leading-6 text-slate-500">{shot.caption}</figcaption></figure>)}</div></section> : null}

        <section className="mt-12"><h2 className="text-2xl font-semibold text-brand-ink">{labels.caseStudy}</h2><div className="mt-5 grid gap-5 lg:grid-cols-2">{caseItems.map(([title, text]) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="text-lg font-semibold text-brand-ink">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{text || labels.addContent}</p></article>)}</div></section>

        {related.length ? <section className="mt-16"><h2 className="text-2xl font-semibold text-brand-ink">{labels.related}</h2><div className="mt-6 grid gap-6 lg:grid-cols-2">{related.map((item) => <ProjectCard key={item.slug} project={item} />)}</div></section> : null}
      </Container>
    </div>
  );
}
