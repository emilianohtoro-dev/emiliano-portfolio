"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  LEVEL_LABELS,
  TECH_CATEGORIES,
  TECH_STACK_HEADER,
  pickText,
  type SkillLevel,
} from "@/data/portfolio";
import { AlternatingTimeline } from "@/components/ui/AlternatingTimeline";
import { SkillIcon } from "@/components/ui/BrandIcons";
import { CodeShowcase } from "@/components/ui/CodeShowcase";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

function getLevelBadgeClasses(level: SkillLevel): string {
  switch (level) {
    case "AVANZADO":
      return "border-primary/30 bg-primary/15 text-accent";
    case "INTERMEDIO":
      return "border-sky-500/30 bg-sky-500/10 text-sky-400";
    case "EN APRENDIZAJE":
      return "border-border bg-background/60 text-muted";
  }
}

export function TechStack() {
  const { lang } = useLanguage();

  return (
    <section id="tech-stack" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={pickText(TECH_STACK_HEADER.eyebrow, lang)}
          title={pickText(TECH_STACK_HEADER.title, lang)}
        />

        <CodeShowcase />

        <AlternatingTimeline
          items={TECH_CATEGORIES}
          getKey={(category) => category.id}
          renderItem={(category) => (
            <SpotlightCard className="rounded-2xl border border-border bg-card/70 p-6 transition-all hover:border-primary/35 hover:shadow-lg hover:shadow-primary/5">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-accent">
                  <SkillIcon name={category.icon} className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  {pickText(category.title, lang)}
                </h3>
              </div>

              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name.es}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background/50 px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-accent">
                        <SkillIcon name={skill.icon} className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {pickText(skill.name, lang)}
                      </span>
                    </div>

                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${getLevelBadgeClasses(
                        skill.level
                      )}`}
                    >
                      {pickText(LEVEL_LABELS[skill.level], lang)}
                    </span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          )}
        />
      </div>
    </section>
  );
}
