"use client";

import { Code2, Cpu, ShieldCheck, Wrench } from "lucide-react";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { skillGroups } from "@/data/skills";
import { Reveal } from "./animations/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";

const icons = [ShieldCheck, Code2, Cpu, Wrench];

export function SkillsSection() {
  const { language } = useLanguage();
  const ar = language === "ar";
  return (
    <section id="skills" className="border-y border-slate-200 bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={ar ? "المهارات" : "Skills"} title={ar ? "مجموعة أدوات مركزة لبناء منتجات ويب حديثة وآمنة." : "A focused toolkit for secure, modern web products."} description={ar ? "بيانات المهارات مركزية وسهلة التعديل مع تطور خبرتك الموثقة." : "Skill data is centralized and easy to edit as your verified experience evolves."} />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups[language].map((group, index) => {
            const Icon = icons[index];
            return <Reveal key={group.title} delay={index * 0.05}><article className="h-full rounded-2xl border border-slate-200 bg-brand-paper p-6 transition hover:-translate-y-1 hover:border-brand-gold/50 hover:shadow-soft"><div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-navy text-white"><Icon className="h-5 w-5" /></div><h3 className="mt-5 text-lg font-semibold text-brand-ink">{group.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{group.description}</p><div className="mt-5 flex flex-wrap gap-2">{group.items.map((item) => <span key={item} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">{item}</span>)}</div></article></Reveal>;
          })}
        </div>
      </Container>
    </section>
  );
}
