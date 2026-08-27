"use client";

import Link from "next/link";
import { Container } from "@/components/Container";
import { useLanguage } from "@/i18n/LanguageProvider";

export function NotFoundContent() {
  const { language } = useLanguage();
  const ar = language === "ar";
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-gold">404</p>
      <h1 className="mt-4 text-4xl font-semibold text-brand-ink">{ar ? "الصفحة غير موجودة." : "Page not found."}</h1>
      <p className="mt-4 text-slate-600">{ar ? "الصفحة أو المشروع الذي طلبته غير موجود." : "The page or project you requested does not exist."}</p>
      <Link href="/" className="mt-8 inline-flex rounded-xl bg-brand-navy px-5 py-3 text-sm font-semibold text-white">{ar ? "العودة للرئيسية" : "Back home"}</Link>
    </Container>
  );
}
