"use client";

import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectFilter } from "@/components/ProjectFilter";
import { useLanguage } from "@/i18n/LanguageProvider";

export function ProjectsPageContent() {
  const { language } = useLanguage();
  const ar = language === "ar";
  return (
    <div className="py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow={ar ? "المشاريع" : "Projects"} title={ar ? "دراسات حالة توضح النطاق والتقنيات والجوانب الأمنية وتترك مساحة للأدلة الموثقة." : "Case studies with clear scope, technologies, security considerations, and room for verified evidence."} description={ar ? "تُنشأ المشاريع من src/data/projects.ts، لذلك إضافة مشروع جديد لا تتطلب إعادة بناء هذه الصفحة يدويًا." : "Projects are generated from src/data/projects.ts, so adding a new project does not require rebuilding this page."} />
        <div className="mt-10"><ProjectFilter /></div>
      </Container>
    </div>
  );
}
