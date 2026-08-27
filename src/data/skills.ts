import type { Language } from "@/i18n/LanguageProvider";

export type SkillGroup = {
  title: string;
  description: string;
  items: readonly string[];
};

export const skillGroups: Record<Language, readonly SkillGroup[]> = {
  en: [
    {
      title: "Cybersecurity",
      description: "Security concepts reflected in the provided project brief and stated areas of interest.",
      items: ["OWASP", "Web Security", "Authentication", "Authorization", "Secure Coding", "Vulnerability Analysis"],
    },
    {
      title: "Development",
      description: "Web technologies named in the portfolio specification and verified project brief.",
      items: ["JavaScript", "TypeScript", "React", "Next.js", "PHP", "HTML", "CSS", "SQL"],
    },
    {
      title: "AI",
      description: "AI focus areas requested for the portfolio without adding unverified model or dataset claims.",
      items: ["Artificial Intelligence", "AI-powered Applications", "AI Analytics"],
    },
    {
      title: "Tools",
      description: "Development and deployment tools requested for this portfolio.",
      items: ["Git", "GitHub", "VS Code", "Vercel", "Linux"],
    },
  ],
  ar: [
    {
      title: "الأمن السيبراني",
      description: "مفاهيم أمنية مستندة إلى متطلبات المشروع ومجالات الاهتمام المذكورة.",
      items: ["OWASP", "أمن الويب", "المصادقة", "الصلاحيات", "البرمجة الآمنة", "تحليل الثغرات"],
    },
    {
      title: "التطوير",
      description: "تقنيات تطوير الويب المذكورة في مواصفات الـPortfolio والمشاريع المتوفرة.",
      items: ["JavaScript", "TypeScript", "React", "Next.js", "PHP", "HTML", "CSS", "SQL"],
    },
    {
      title: "الذكاء الاصطناعي",
      description: "مجالات التركيز في الذكاء الاصطناعي دون إضافة ادعاءات غير موثقة حول النماذج أو البيانات.",
      items: ["الذكاء الاصطناعي", "تطبيقات مدعومة بالذكاء الاصطناعي", "تحليلات الذكاء الاصطناعي"],
    },
    {
      title: "الأدوات",
      description: "أدوات التطوير والنشر المستخدمة أو المطلوبة لهذا الـPortfolio.",
      items: ["Git", "GitHub", "VS Code", "Vercel", "Linux"],
    },
  ],
};
