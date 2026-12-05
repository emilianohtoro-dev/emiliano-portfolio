"use client";

import React from "react";
import { Briefcase } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  EXPERIENCES,
  EXPERIENCE_HEADER,
  pickText,
} from "@/data/portfolio";
import { AlternatingTimeline } from "@/components/ui/AlternatingTimeline";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function Experience() {
  const { lang } = useLanguage();

  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={pickText(EXPERIENCE_HEADER.eyebrow, lang)}
          title={pickText(EXPERIENCE_HEADER.title, lang)}
        />

        <AlternatingTimeline
          items={EXPERIENCES}
          getKey={(exp) => exp.id}
          renderItem={(exp) => (
            <SpotlightCard className="rounded-2xl border border-border bg-card/70 p-6 transition-all hover:border-primary/35 hover:shadow-lg hover:shadow-primary/5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  {pickText(exp.period, lang)}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-accent">
                  <Briefcase className="h-4 w-4" />
                </span>
              </div>

              <h3 className="text-lg font-bold text-foreground">
                {pickText(exp.role, lang)}
              </h3>

              <p className="mt-1 text-sm font-medium text-muted">
                {exp.organization} · {pickText(exp.location, lang)}
              </p>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                {exp.bullets[lang].map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          )}
        />
      </div>
    </section>
  );
}
