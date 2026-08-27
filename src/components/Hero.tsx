"use client";

import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "./Container";
import { getProfile } from "@/data/profile";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const profile = getProfile(language);
  const initial = reduceMotion ? false : { opacity: 0, y: 16 };
  const isArabic = language === "ar";
  const focusItems = isArabic
    ? ["أمن تطبيقات الويب", "تفكير منتجات مدعوم بالذكاء الاصطناعي", "أنظمة Full-Stack قابلة للصيانة"]
    : ["Web Application Security", "AI-powered Product Thinking", "Maintainable Full-Stack Systems"];

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white">
      <div className="grid-pattern absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_86%)]" aria-hidden="true" />
      <Container className="relative py-20 sm:py-24 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_.92fr]">
          <div className="max-w-3xl">
            <motion.div initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="inline-flex items-center gap-2 rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3.5 py-2 text-xs font-semibold tracking-[0.14em] text-brand-navy">
              <Sparkles className="h-4 w-4 text-brand-gold" /> {isArabic ? "الأمن السيبراني × الذكاء الاصطناعي × تطوير الويب" : "CYBERSECURITY × AI × WEB DEVELOPMENT"}
            </motion.div>
            <motion.h1 initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.08 }} className="mt-7 text-balance text-5xl font-semibold tracking-[-0.045em] text-brand-ink sm:text-6xl lg:text-7xl">
              {profile.tagline}
            </motion.h1>
            <motion.p initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.15 }} className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              {profile.summary}
            </motion.p>
            <motion.div initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.22 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/projects" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-navy px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#2f3965]">
                {isArabic ? "عرض المشاريع" : "View Projects"} <ArrowRight className={`h-4 w-4 ${isArabic ? "rotate-180" : ""}`} />
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-brand-ink transition hover:border-brand-gold hover:bg-brand-gold/5">
                {isArabic ? "تواصل معي" : "Contact Me"}
              </Link>
            </motion.div>
          </div>

          <motion.div initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.12 }} className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-8 rounded-[2.5rem] bg-brand-navy/5 blur-3xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-brand-ink p-6 shadow-soft sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{isArabic ? "التركيز الهندسي" : "Engineering Focus"}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{isArabic ? "الأمان منذ التصميم" : "Secure by design"}</p>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-brand-gold/30 bg-brand-gold/10 text-brand-gold"><ShieldCheck className="h-6 w-6" /></div>
              </div>
              <div className="mt-6 space-y-3">
                {focusItems.map((item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-navy text-xs font-bold text-white">0{index + 1}</span>
                    <span className="text-sm font-medium text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-xl border border-brand-gold/20 bg-brand-gold/10 p-4 text-sm leading-6 text-slate-300">
                {isArabic ? "مصمم لإظهار العمق التقني دون المبالغة في المؤهلات أو الادعاءات غير الموثقة." : "Built to communicate technical depth without overstating unverified credentials or project claims."}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
