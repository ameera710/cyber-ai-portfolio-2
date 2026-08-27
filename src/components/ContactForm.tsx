"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { profile } from "@/data/profile";
import { useLanguage } from "@/i18n/LanguageProvider";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const { language } = useLanguage();
  const ar = language === "ar";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const subject = String(data.get("subject") ?? "Portfolio contact");
    const message = String(data.get("message") ?? "");
    if (profile.email.startsWith("[")) {
      setStatus(ar ? "أضف بريدك الحقيقي في src/data/profile.ts لتفعيل mailto." : "Add your real email in src/data/profile.ts to enable the mailto fallback.");
      return;
    }
    const body = `${ar ? "الاسم" : "Name"}: ${name}\n\n${message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(ar ? "يُفترض أن يفتح تطبيق البريد مع الرسالة جاهزة. الموقع لا يرسل الرسائل مباشرة." : "Your email app should open with the message prepared. This site does not send messages directly.");
  }

  const inputClass = "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-normal outline-none transition focus:border-brand-navy";
  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-brand-ink">{ar ? "الاسم" : "Name"}<input name="name" required autoComplete="name" className={inputClass} /></label>
        <label className="text-sm font-semibold text-brand-ink">{ar ? "البريد الإلكتروني" : "Email"}<input name="email" type="email" required autoComplete="email" className={inputClass} /></label>
      </div>
      <label className="mt-5 block text-sm font-semibold text-brand-ink">{ar ? "الموضوع" : "Subject"}<input name="subject" required className={inputClass} /></label>
      <label className="mt-5 block text-sm font-semibold text-brand-ink">{ar ? "الرسالة" : "Message"}<textarea name="message" required rows={6} className={`${inputClass} resize-y`} /></label>
      <button type="submit" className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-navy px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#2f3965]">{ar ? "تجهيز البريد" : "Prepare Email"} <Send className={`h-4 w-4 ${ar ? "rotate-180" : ""}`} /></button>
      <p className="mt-4 text-sm leading-6 text-slate-500" aria-live="polite">{status || (ar ? "لا يوجد Backend متصل حاليًا. إرسال النموذج يجهز رسالة mailto في تطبيق البريد." : "No backend is connected. Submitting prepares a mailto message in your email application.")}</p>
    </form>
  );
}
