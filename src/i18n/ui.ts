import type { Language } from "./LanguageProvider";

export const ui = {
  en: {
    nav: { home: "Home", about: "About", projects: "Projects", skills: "Skills", contact: "Contact", contactMe: "Contact Me", open: "Open navigation menu", close: "Close navigation menu", homeAria: "Go to homepage", language: "العربية" },
    common: { github: "GitHub", linkedin: "LinkedIn", liveDemo: "Live Demo", sourceNote: "Source note", backToProjects: "Back to projects", allProjects: "All projects", viewWork: "View Work" },
    categories: { All: "All", Cybersecurity: "Cybersecurity", AI: "AI", "Web Development": "Web Development", "Full Stack": "Full Stack" },
  },
  ar: {
    nav: { home: "الرئيسية", about: "نبذة عني", projects: "المشاريع", skills: "المهارات", contact: "تواصل", contactMe: "تواصل معي", open: "فتح قائمة التنقل", close: "إغلاق قائمة التنقل", homeAria: "الانتقال إلى الصفحة الرئيسية", language: "English" },
    common: { github: "GitHub", linkedin: "LinkedIn", liveDemo: "عرض مباشر", sourceNote: "ملاحظة المصدر", backToProjects: "العودة إلى المشاريع", allProjects: "كل المشاريع", viewWork: "عرض الأعمال" },
    categories: { All: "الكل", Cybersecurity: "الأمن السيبراني", AI: "الذكاء الاصطناعي", "Web Development": "تطوير الويب", "Full Stack": "Full Stack" },
  },
} as const satisfies Record<Language, object>;
