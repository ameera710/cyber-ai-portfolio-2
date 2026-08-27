"use client";

import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";
import { useLanguage } from "@/i18n/LanguageProvider";

function safeHref(value: string) { return value.startsWith("[") ? "#" : value; }

export function Footer() {
  const { language } = useLanguage();
  const ar = language === "ar";
  return (
    <footer className="border-t border-slate-200 bg-brand-paper">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>© {new Date().getFullYear()} {profile.name}. {ar ? "تم البناء باستخدام Next.js." : "Built with Next.js."}</p>
        <div className="flex items-center gap-5"><Link href="/projects" className="hover:text-brand-navy">{ar ? "المشاريع" : "Projects"}</Link><Link href="/contact" className="hover:text-brand-navy">{ar ? "تواصل" : "Contact"}</Link><a href={safeHref(profile.github)} aria-label="GitHub" className="hover:text-brand-navy"><Github className="h-4 w-4" /></a><a href={safeHref(profile.linkedin)} aria-label="LinkedIn" className="hover:text-brand-navy"><Linkedin className="h-4 w-4" /></a></div>
      </div>
    </footer>
  );
}
