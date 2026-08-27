"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { profile } from "@/data/profile";
import { useLanguage } from "@/i18n/LanguageProvider";

export function ContactPageContent() {
  const { language } = useLanguage();
  const ar = language === "ar";
  const items = [
    { icon: Mail, label: ar ? "البريد الإلكتروني" : "Email", value: profile.email },
    { icon: Github, label: "GitHub", value: profile.github },
    { icon: Linkedin, label: "LinkedIn", value: profile.linkedin },
  ];
  return (
    <div className="py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow={ar ? "تواصل" : "Contact"} title={ar ? "ابدأ محادثة." : "Start a conversation."} description={ar ? "عدّل بيانات التواصل الحقيقية في src/data/profile.ts. هذه النسخة لا تدّعي إرسال النموذج من خلال Backend غير موجود." : "Edit your real contact details in src/data/profile.ts. This starter does not claim to send form submissions through a backend."} />
        <div className="mt-10 grid gap-7 lg:grid-cols-[.8fr_1.2fr]">
          <div className="space-y-4">{items.map((item) => <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5"><item.icon className="h-5 w-5 text-brand-gold" /><p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{item.label}</p><p className="mt-1 break-all text-sm font-medium text-brand-ink">{item.value}</p></div>)}</div>
          <ContactForm />
        </div>
      </Container>
    </div>
  );
}
