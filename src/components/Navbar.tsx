"use client";

import Link from "next/link";
import { Github, Languages, Linkedin, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { useLanguage } from "@/i18n/LanguageProvider";
import { ui } from "@/i18n/ui";

function safeHref(value: string) {
  return value.startsWith("[") ? "#" : value;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();
  const copy = ui[language];
  const links = [
    { href: "/", label: copy.nav.home },
    { href: "/about", label: copy.nav.about },
    { href: "/projects", label: copy.nav.projects },
    { href: "/#skills", label: copy.nav.skills },
    { href: "/contact", label: copy.nav.contact },
  ];

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-brand-paper/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 font-semibold text-brand-ink" aria-label={copy.nav.homeAria}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-navy text-sm font-bold text-white">{profile.initials}</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-slate-600 transition hover:text-brand-navy">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button type="button" onClick={toggleLanguage} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-brand-navy transition hover:border-brand-gold/60" aria-label="Switch language">
            <Languages className="h-4 w-4" /> {copy.nav.language}
          </button>
          <a href={safeHref(profile.github)} aria-label="GitHub" className="rounded-lg p-2 text-slate-600 transition hover:bg-white hover:text-brand-navy">
            <Github className="h-5 w-5" />
          </a>
          <a href={safeHref(profile.linkedin)} aria-label="LinkedIn" className="rounded-lg p-2 text-slate-600 transition hover:bg-white hover:text-brand-navy">
            <Linkedin className="h-5 w-5" />
          </a>
          <Link href="/contact" className="ms-2 rounded-xl bg-brand-navy px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#2f3965]">
            {copy.nav.contactMe}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button type="button" onClick={toggleLanguage} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-brand-navy" aria-label="Switch language">
            <Languages className="h-4 w-4" /> {copy.nav.language}
          </button>
          <button
            type="button"
            className="rounded-xl border border-slate-200 bg-white p-2.5 text-brand-ink"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? copy.nav.close : copy.nav.open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="fixed inset-x-0 top-[73px] z-40 min-h-[calc(100dvh-73px)] border-t border-slate-200 bg-brand-paper px-5 py-8 lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col" aria-label="Mobile navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="border-b border-slate-200 py-4 text-lg font-medium text-brand-ink">
                {link.label}
              </Link>
            ))}
            <div className="mt-8 flex items-center gap-3">
              <a href={safeHref(profile.github)} className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold">
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a href={safeHref(profile.linkedin)} className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
