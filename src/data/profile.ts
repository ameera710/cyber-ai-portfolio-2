import type { Language } from "@/i18n/LanguageProvider";

export const profile = {
  name: "Ameera Mishal Al-Baidani Alharbi",
  initials: "AA",
  email: "Ameeraalharbi93@icloud.com" as string,
  github: "https://github.com/ameera710" as string,
  linkedin: "" as string,
  localized: {
    en: {
      name: "Ameera Mishal Al-Baidani Alharbi",
      role: "Cybersecurity, SOC Operations & SIEM Analysis",
      tagline: "Building Secure, Intelligent Digital Experiences.",
      summary: "I build thoughtful web experiences with a focus on secure development, practical AI, and maintainable product architecture.",
      about: "I am a Cybersecurity Master's student at Qassim University with a bachelor's degree in computer science. I focus on SOC operations, SIEM monitoring, security log analysis and threat detection, and I build web and blockchain projects.",
      interests: [
        "Web Application Security",
        "Secure Authentication & Access Control",
        "AI-powered Applications",
        "Full-Stack Web Development",
        "Accessible Product Design",
      ],
    },
    ar: {
      name: "أميرة مشعل البيضاني الحربي",
      role: "الأمن السيبراني، عمليات SOC وتحليل SIEM",
      tagline: "أبني تجارب رقمية آمنة وذكية.",
      summary: "أطوّر تجارب ويب مدروسة مع التركيز على التطوير الآمن، والذكاء الاصطناعي العملي، وبنية المنتجات القابلة للصيانة والتطوير.",
      about: "طالبة ماجستير أمن سيبراني في جامعة القصيم وحاصلة على بكالوريوس علوم الحاسب. أركز على عمليات SOC ومراقبة SIEM وتحليل السجلات الأمنية واكتشاف التهديدات، وأبني مشاريع ويب وبلوك تشين.",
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
