"use client";

import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./animations/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";

export function ExperienceSection() {
  const { language } = useLanguage();
  const ar = language === "ar";
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <SectionHeading eyebrow={ar ? "الخبرة والتعليم" : "Experience & Education"} title={ar ? "أضف فقط المحطات الموثقة من خلفيتك الحقيقية." : "Add only verified milestones from your real background."} />
          <Reveal><div className="rounded-3xl border border-dashed border-brand-navy/30 bg-white p-8 shadow-sm sm:p-10"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-gold">{ar ? "قسم قابل للتعديل" : "Editable Section"}</p><h3 className="mt-4 text-2xl font-semibold text-brand-ink">{ar ? "ضع مسارك المهني والتعليمي الموثق هنا." : "Your verified timeline goes here."}</h3><p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">{ar ? "أضف وظائفك الفعلية، والجهات، والدرجات العلمية، والمؤسسات، والتواريخ، والإنجازات الموثقة. هذه النسخة تتجنب عمدًا اختراع أي معلومات شخصية." : "Add your actual roles, organizations, degree names, institutions, dates, and verified achievements. This starter intentionally avoids inventing any personal background."}</p></div></Reveal>
        </div>
      </Container>
    </section>
  );
}
