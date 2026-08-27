"use client";

import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "@/i18n/LanguageProvider";

export function ContactSection() {
  const { language } = useLanguage();
  const ar = language === "ar";
  return (
    <section className="border-t border-slate-200 bg-white py-20 sm:py-24">
      <Container>
        <div className="rounded-[2rem] bg-brand-navy px-6 py-10 text-white sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div><SectionHeading invert eyebrow={ar ? "تواصل" : "Contact"} title={ar ? "لديك مشروع أو فرصة أو نقاش تقني؟" : "Have a project, role, or technical conversation in mind?"} description={ar ? "استخدم صفحة التواصل لتجهيز رسالة. النموذج يعتمد على mailto ما لم تربطه بخدمة إرسال فعلية لاحقًا." : "Use the contact page to prepare a message. The form uses mailto unless you connect a real backend later."} /></div>
          <div className="mt-8 flex shrink-0 flex-col gap-3 sm:flex-row lg:mt-0">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-brand-navy"><Mail className="h-4 w-4" /> {ar ? "تواصل معي" : "Contact Me"}</Link>
            <Link href="/projects" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3.5 text-sm font-semibold text-white">{ar ? "عرض الأعمال" : "View Work"} <ArrowRight className={`h-4 w-4 ${ar ? "rotate-180" : ""}`} /></Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
