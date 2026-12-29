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
        <SectionHeading eyebrow={ar ? "المشاريع" : "Projects"} title={ar ? "مشاريعي" : "My projects"} description={ar ? "نطاق كل مشروع وتقنياته وجوانبه الأمنية." : "Scope, technologies and security considerations for each project."} />
        <div className="mt-10"><ProjectFilter /></div>
      </Container>
    </div>
  );
}
