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
      description: "Security concepts I apply and want to grow in.",
      items: ["SOC Fundamentals", "SIEM Monitoring", "Log Analysis", "Threat Detection", "Network Security", "OWASP"],
    },
    {
      title: "Development",
      description: "Web technologies I work with.",
      items: ["Python", "Java", "JavaScript", "PHP", "SQL", "MySQL", "HTML", "CSS", "Node.js", "Hyperledger Fabric"],
    },
    {
      title: "AI",
      description: "AI areas I focus on.",
      items: ["Artificial Intelligence", "AI-powered Applications", "AI Analytics"],
    },
    {
      title: "Tools",
      description: "Tools I use.",
      items: ["Splunk (foundational)", "Microsoft Sentinel (foundational)", "Wireshark", "Linux", "Windows", "GitHub", "VS Code"],
    },
  ],
  ar: [
    {
      title: "الأمن السيبراني",
      description: "مجالات الأمن التي أركز عليها.",
      items: ["أساسيات SOC", "مراقبة SIEM", "تحليل السجلات", "اكتشاف التهديدات", "أمن الشبكات", "OWASP"],
    },
    {
      title: "التطوير",
      description: "التقنيات التي أعمل بها.",
      items: ["Python", "Java", "JavaScript", "PHP", "SQL", "MySQL", "HTML", "CSS", "Node.js", "Hyperledger Fabric"],
    },
    {
      title: "الذكاء الاصطناعي",
      description: "مجالات الذكاء الاصطناعي التي أركز عليها.",
      items: ["الذكاء الاصطناعي", "تطبيقات مدعومة بالذكاء الاصطناعي", "تحليلات الذكاء الاصطناعي"],
    },
    {
      title: "الأدوات",
      description: "الأدوات التي أستخدمها.",
      items: ["Splunk (foundational)", "Microsoft Sentinel (foundational)", "Wireshark", "Linux", "Windows", "GitHub", "VS Code"],
    },
  ],
};
