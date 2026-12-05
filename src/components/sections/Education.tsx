"use client";

import React from "react";
import { GraduationCap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  EDUCATION_HEADER,
  EDUCATION_ITEMS,
  pickText,
} from "@/data/portfolio";
import { AlternatingTimeline } from "@/components/ui/AlternatingTimeline";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function Education() {
  const { lang } = useLanguage();

  return (
    <section id="education" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={pickText(EDUCATION_HEADER.eyebrow, lang)}
          title={pickText(EDUCATION_HEADER.title, lang)}
        />

        <AlternatingTimeline
          items={EDUCATION_ITEMS}
          getKey={(item) => item.id}
          renderItem={(item) => (
            <SpotlightCard className="rounded-2xl border border-border bg-card/70 p-6 text-center transition-all hover:border-primary/35 hover:shadow-lg hover:shadow-primary/5">
              <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-accent">
                <GraduationCap className="h-5 w-5" />
              </div>

              <h3 className="text-lg font-bold text-foreground">
                {pickText(item.title, lang)}
              </h3>

              <p className="mt-1.5 text-sm font-medium text-accent">
                {pickText(item.institution, lang)}
              </p>

              <p className="mt-1 text-xs text-muted">
                {pickText(item.period, lang)}
              </p>

              {item.details && (
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {pickText(item.details, lang)}
                </p>
              )}

              <div className="mt-5">
                <span className="inline-block rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-accent">
                  {pickText(item.status, lang)}
                </span>
              </div>
            </SpotlightCard>
          )}
        />
      </div>
    </section>
  );
}
