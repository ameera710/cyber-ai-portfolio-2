"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { projectCategories, projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { useLanguage } from "@/i18n/LanguageProvider";
import { ui } from "@/i18n/ui";

export function ProjectFilter() {
  const [active, setActive] = useState<(typeof projectCategories)[number]>("All");
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const copy = ui[language];
  const filtered = active === "All" ? projects : projects.filter((project) => project.category.includes(active));

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={language === "ar" ? "تصفية المشاريع حسب التصنيف" : "Filter projects by category"}>
        {projectCategories.map((category) => (
          <button key={category} type="button" aria-pressed={active === category} onClick={() => setActive(category)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${active === category ? "bg-brand-navy text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-brand-gold/60"}`}>{copy.categories[category]}</button>
        ))}
      </div>
      <motion.div layout={!reduceMotion} className="mt-8 grid gap-6 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">{filtered.map((project) => <motion.div key={project.slug} layout={!reduceMotion} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.25 }}><ProjectCard project={project} /></motion.div>)}</AnimatePresence>
      </motion.div>
    </div>
  );
}
