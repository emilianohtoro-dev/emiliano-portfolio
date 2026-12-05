"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ABOUT_DATA, pickText } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function About() {
  const { lang } = useLanguage();

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={pickText(ABOUT_DATA.eyebrow, lang)}
          title={pickText(ABOUT_DATA.title, lang)}
        />

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left column: Narrative + Seeking */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5 }}
            className="space-y-5 lg:col-span-7"
          >
            {ABOUT_DATA.paragraphs[lang].map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-muted sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}

            {/* What I'm looking for highlight box */}
            <div className="mt-6 rounded-2xl border border-primary/25 bg-card/70 p-6 shadow-sm backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-accent">
                  <Compass className="h-4 w-4" />
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  {pickText(ABOUT_DATA.seekingTitle, lang)}
                </h3>
              </div>
              <p className="mb-3 text-sm text-muted">
                {pickText(ABOUT_DATA.seekingSubtitle, lang)}
              </p>
              <div className="flex flex-wrap gap-2">
                {ABOUT_DATA.seekingRoles[lang].map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-accent"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right column: Vertical timeline milestones */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative pl-8">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-2.5 w-px bg-border"
              />

              <div className="space-y-8">
                {ABOUT_DATA.milestones.map((item) => (
                  <div key={item.id} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-[26px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-primary bg-background"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    </span>

                    <div className="rounded-xl border border-border bg-card/60 p-5 transition-colors hover:border-primary/35">
                      <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                        {pickText(item.period, lang)}
                      </p>
                      <h3 className="mt-1.5 text-base font-semibold text-foreground">
                        {pickText(item.title, lang)}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {pickText(item.subtitle, lang)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
