"use client";

import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "@/i18n/LanguageProvider";

const content = {
  en: {
    eyebrow: "Background",
    title: "Education, experience and certifications",
    groups: [
      { title: "Education", items: ["Master's in Cybersecurity, Qassim University (in progress, expected 2027)", "Bachelor's in Computer Science, Qassim University (Excellent, Second-Class Honors)"] },
      { title: "Experience", items: ["Computer-Based Testing Supervisor, Qiyas (part time): exam upload and download, computer readiness, technical issues and coordination with technical support"] },
      { title: "Certifications & Courses", items: ["Certified Ethical Hacker (CEH)", "Introduction to SIEM (Splunk), Coursera", "Kaspersky Cyber Generation, Technical Support Specialization", "Fortinet Network Security Associate (NSE 1 & NSE 2)", "Active Directory Domain Services & Certificate Services, Microsoft Learn", "AWS Academy Graduate, Generative AI Foundations", "Microsoft Copilot Adoption, Qassim University"] },
      { title: "Research & Publication", items: ["Countermeasures and Techniques of Phishing Attacks Awareness in Social Media Security. ICCIT 2022, published in IEEE Xplore, January 2022"] },
    ],
  },
  ar: {
    eyebrow: "المسيرة",
    title: "التعليم والخبرة والشهادات",
    groups: [
      { title: "التعليم", items: ["ماجستير الأمن السيبراني، جامعة القصيم (قيد الدراسة، التخرج المتوقع 2027)", "بكالوريوس علوم الحاسب، جامعة القصيم (ممتاز مع مرتبة الشرف الثانية)"] },
      { title: "الخبرة", items: ["مشرفة اختبارات محوسبة، قياس (دوام جزئي): رفع وتنزيل الاختبارات، وجاهزية الأجهزة، ومعالجة المشكلات التقنية والتنسيق مع الدعم الفني"] },
      { title: "الشهادات والدورات", items: ["الهاكر الأخلاقي المعتمد (CEH)", "مقدمة في SIEM (Splunk)، Coursera", "Kaspersky Cyber Generation، تخصص الدعم الفني", "Fortinet Network Security Associate (NSE 1 و NSE 2)", "Active Directory Domain Services & Certificate Services، Microsoft Learn", "AWS Academy Graduate، أساسيات الذكاء الاصطناعي التوليدي", "تبني Microsoft Copilot، جامعة القصيم"] },
      { title: "البحث العلمي", items: ["Countermeasures and Techniques of Phishing Attacks Awareness in Social Media Security. مؤتمر ICCIT 2022، منشور في IEEE Xplore، يناير 2022"] },
    ],
  },
} as const;

export function ExperienceSection() {
  const { language } = useLanguage();
  const copy = content[language];
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {copy.groups.map((group) => (
            <article key={group.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="text-xl font-semibold text-brand-ink">{group.title}</h3>
              <ul className="mt-4 list-disc space-y-3 ps-5 text-sm leading-7 text-slate-600">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
