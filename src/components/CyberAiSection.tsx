"use client";

import { Bot, KeyRound, Shield, TestTubeDiagonal } from "lucide-react";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./animations/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";

export function CyberAiSection() {
  const { language } = useLanguage();
  const ar = language === "ar";
  const topics = ar ? [
    { icon: Shield, title: "أمن تطبيقات الويب", text: "تفكير مستند إلى OWASP، وبرمجة آمنة، ومعالجة صحيحة للمخرجات، والوعي بالمخاطر الشائعة في الويب." },
    { icon: KeyRound, title: "المصادقة والتحكم في الوصول", text: "تصميم المصادقة والتحقق من الأدوار بحيث تتم حماية الإجراءات الحساسة من جهة الخادم." },
    { icon: TestTubeDiagonal, title: "تحليل الثغرات", text: "منهج تعليمي يركز على اكتشاف نقاط الضعف والتحقق من فعالية الضوابط الدفاعية." },
    { icon: Bot, title: "الذكاء الاصطناعي العملي", text: "استخدام الذكاء الاصطناعي كقدرة منتج للتحليل وسير العمل الذكي دون إضافة ادعاءات غير موثقة عن النماذج." },
  ] : [
    { icon: Shield, title: "Web Application Security", text: "OWASP-informed thinking, secure coding, output handling, and common web risk awareness." },
    { icon: KeyRound, title: "Authentication & Access Control", text: "Designing authentication and role checks so sensitive actions are protected server-side." },
    { icon: TestTubeDiagonal, title: "Vulnerability Analysis", text: "A learning-focused approach to identifying weak points and validating defensive controls." },
    { icon: Bot, title: "Practical AI", text: "Using AI as a product capability for analysis and intelligent workflows without unverified model claims." },
  ];

  return (
    <section className="bg-brand-ink py-20 text-white sm:py-24">
      <Container>
        <SectionHeading invert eyebrow={ar ? "الأمن السيبراني + الذكاء الاصطناعي" : "Cybersecurity + AI"} title={ar ? "تطوير واعٍ بالأمان يلتقي مع تصميم منتجات ذكية." : "Security-aware development meets intelligent product design."} description={ar ? "التركيز هنا تعليمي وتطبيقي، دون ادعاء شهادات أو خبرة في اختبار الاختراق غير مذكورة." : "The focus is educational and implementation-oriented, without claiming unprovided certifications or penetration-testing experience."} />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {topics.map((topic, index) => <Reveal key={topic.title} delay={index * 0.05}><article className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7"><topic.icon className="h-6 w-6 text-brand-gold" /><h3 className="mt-5 text-lg font-semibold text-white">{topic.title}</h3><p className="mt-2 text-sm leading-7 text-slate-300">{topic.text}</p></article></Reveal>)}
        </div>
      </Container>
    </section>
  );
}
