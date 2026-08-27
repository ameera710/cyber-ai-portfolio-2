import type { Language } from "@/i18n/LanguageProvider";

export const profile = {
  name: "[YOUR NAME]",
  initials: "YN",
  email: "[YOUR EMAIL]",
  github: "[YOUR GITHUB]",
  linkedin: "[YOUR LINKEDIN]",
  localized: {
    en: {
      role: "Cybersecurity, AI & Web Development",
      tagline: "Building Secure, Intelligent Digital Experiences.",
      summary: "I build thoughtful web experiences with a focus on secure development, practical AI, and maintainable product architecture.",
      about: "This section is intentionally editable. Add your verified background, experience, education, and professional story here without including claims that are not supported by your real profile.",
      interests: [
        "Web Application Security",
        "Secure Authentication & Access Control",
        "AI-powered Applications",
        "Full-Stack Web Development",
        "Accessible Product Design",
      ],
    },
    ar: {
      role: "الأمن السيبراني، الذكاء الاصطناعي وتطوير الويب",
      tagline: "أبني تجارب رقمية آمنة وذكية.",
      summary: "أطوّر تجارب ويب مدروسة مع التركيز على التطوير الآمن، والذكاء الاصطناعي العملي، وبنية المنتجات القابلة للصيانة والتطوير.",
      about: "هذا القسم قابل للتعديل عمدًا. أضف خلفيتك وخبراتك وتعليمك وقصتك المهنية الموثقة فقط، دون إدراج أي معلومات أو إنجازات غير مدعومة بملفك الحقيقي.",
      interests: [
        "أمن تطبيقات الويب",
        "المصادقة الآمنة والتحكم في الوصول",
        "التطبيقات المدعومة بالذكاء الاصطناعي",
        "تطوير الويب Full-Stack",
        "تصميم منتجات رقمية سهلة الوصول",
      ],
    },
  },
} as const;

export function getProfile(language: Language) {
  return { ...profile, ...profile.localized[language] };
}
