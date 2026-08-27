"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./animations/Reveal";
import { getProfile } from "@/data/profile";
import { useLanguage } from "@/i18n/LanguageProvider";

export function AboutPreview() {
  const { language } = useLanguage();
  const profile = getProfile(language);
  const ar = language === "ar";
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <Reveal><SectionHeading eyebrow={ar ? "نبذة عني" : "About"} title={ar ? "هندسة البرمجيات مع التركيز على الأمان والوضوح والذكاء الاصطناعي المفيد." : "Engineering with security, clarity, and useful AI in mind."} /></Reveal>
          <Reveal delay={0.08} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-soft sm:p-9">
            <p className="text-lg leading-8 text-slate-600">{profile.about}</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {profile.interests.map((interest) => <div key={interest} className="rounded-xl border border-slate-200 bg-brand-paper px-4 py-3 text-sm font-medium text-slate-700">{interest}</div>)}
            </div>
            <Link href="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:underline">
              {ar ? "اقرأ المزيد عن منهجي" : "Read more about my approach"} <ArrowUpRight className={`h-4 w-4 ${ar ? "-rotate-90" : ""}`} />
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
