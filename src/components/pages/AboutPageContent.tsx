"use client";

import { BrainCircuit, Code2, ShieldCheck } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { getProfile } from "@/data/profile";
import { useLanguage } from "@/i18n/LanguageProvider";

export function AboutPageContent() {
  const { language } = useLanguage();
  const ar = language === "ar";
  const profile = getProfile(language);
  const cards = ar ? [
    { icon: ShieldCheck, title: "الأمن السيبراني", text: "اهتمام بـOWASP والمصادقة الآمنة والتحكم في الوصول والبرمجة الآمنة والثغرات الشائعة في تطبيقات الويب." },
    { icon: BrainCircuit, title: "الذكاء الاصطناعي", text: "اهتمام بالتطبيقات والتحليلات المدعومة بالذكاء الاصطناعي مع وضوح حدود ما ينفذه النظام فعليًا." },
    { icon: Code2, title: "هندسة الويب", text: "التركيز على الواجهات المتجاوبة والمكونات القابلة لإعادة الاستخدام ونماذج البيانات القابلة للصيانة والتنفيذ العملي Full-Stack." },
  ] : [
    { icon: ShieldCheck, title: "Cybersecurity", text: "Interest in OWASP, secure authentication, access control, secure coding, and common web vulnerabilities." },
    { icon: BrainCircuit, title: "Artificial Intelligence", text: "Interest in AI-powered applications and analytics with clear boundaries around what the underlying system actually does." },
    { icon: Code2, title: "Web Engineering", text: "Focus on responsive interfaces, reusable components, maintainable data models, and practical full-stack implementation." },
  ];

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow={ar ? "نبذة عني" : "About"} title={ar ? "منهج يوازن بين المنتج والبرمجيات الآمنة وتجارب الويب الذكية." : "A product-minded approach to secure software and intelligent web experiences."} description={ar ? "التاريخ الشخصي متروك للتعديل عمدًا حتى لا يتضمن الـPortfolio أي تعليم أو وظائف أو جهات أو إنجازات غير موثقة." : "Personal history is intentionally left editable so the portfolio never invents unverified education, roles, employers, or achievements."} />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <h2 className="text-2xl font-semibold text-brand-ink">{ar ? "الملف المهني" : "Professional profile"}</h2>
            <p className="mt-4 text-base leading-8 text-slate-600">{profile.about}</p>
            <h3 className="mt-8 text-lg font-semibold text-brand-ink">{ar ? "كيف أفكر في التطوير" : "How I think about development"}</h3>
            <p className="mt-3 text-base leading-8 text-slate-600">{ar ? "ابدأ باحتياجات المستخدم، وحافظ على بنية واضحة، واحمِ حدود الثقة في الخادم، واستخدم الذكاء الاصطناعي عندما يضيف قيمة فعلية للمنتج بدل زيادة التعقيد لمجرد استخدام التقنية." : "Start with user needs, keep architecture understandable, protect trust boundaries on the server, and use AI where it creates measurable product value rather than adding complexity for its own sake."}</p>
          </article>
          <div className="grid gap-4">{cards.map((item) => <article key={item.title} className="rounded-2xl border border-slate-200 bg-brand-paper p-6"><item.icon className="h-6 w-6 text-brand-gold" /><h2 className="mt-4 text-lg font-semibold text-brand-ink">{item.title}</h2><p className="mt-2 text-sm leading-7 text-slate-600">{item.text}</p></article>)}</div>
        </div>
      </Container>
    </div>
  );
}
