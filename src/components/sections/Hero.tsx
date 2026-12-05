"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { HERO_DATA, PROFILE, pickText } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { HeroCodeCard } from "@/components/ui/HeroCodeCard";

export function Hero() {
  const { lang } = useLanguage();

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24 pb-14">
      {/* Subtle radial-masked grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:linear-gradient(to_right,rgba(96,165,250,0.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(96,165,250,0.18)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_60%,transparent_100%)]"
      />

      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-10 h-96 w-96 rounded-full bg-secondary/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-14 lg:flex-row lg:gap-16">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="max-w-2xl text-center lg:text-left"
          >
            {/* Availability badge */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-500 dark:text-emerald-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-400" />
              <span>{pickText(HERO_DATA.availability, lang)}</span>
            </div>

            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent sm:text-sm">
              {pickText(HERO_DATA.eyebrow, lang)}
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>

            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted lg:justify-start">
              <MapPin className="h-4 w-4 text-accent" />
              <span>{PROFILE.location}</span>
            </div>

            {/* Status-dot skill pills */}
            <div className="mt-6 flex flex-wrap justify-center gap-2.5 lg:justify-start">
              {HERO_DATA.pills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs font-medium text-foreground"
                >
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                  {pill}
                </span>
              ))}
            </div>

            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              {pickText(HERO_DATA.bio, lang)}
            </p>

            {/* CTA row */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all hover:bg-secondary hover:shadow-lg hover:shadow-primary/30"
              >
                {pickText(HERO_DATA.ctaProjects, lang)}
                <ArrowRight className="h-4 w-4" />
              </a>

              {PROFILE.cvUrl ? (
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/70 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-accent"
                >
                  <Download className="h-4 w-4" />
                  {pickText(HERO_DATA.ctaCv, lang)}
                </a>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/70 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-accent"
                >
                  <Mail className="h-4 w-4" />
                  {pickText(HERO_DATA.ctaContact, lang)}
                </a>
              )}

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card/70 text-foreground transition-colors hover:border-primary/40 hover:text-accent"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>

              {PROFILE.cvUrl && (
                <a
                  href="#contact"
                  aria-label={pickText(HERO_DATA.ctaContact, lang)}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card/70 text-foreground transition-colors hover:border-primary/40 hover:text-accent"
                >
                  <Mail className="h-5 w-5" />
                </a>
              )}

              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card/70 text-foreground transition-colors hover:border-primary/40 hover:text-accent"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
              )}
            </div>
          </motion.div>

          {/* Right column */}
          <HeroCodeCard />
        </div>
      </div>

      {/* Bottom scroll cue */}
      <div className="relative z-10 mt-12 flex justify-center lg:mt-16">
        <a
          href="#about"
          className="inline-flex flex-col items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-muted transition-colors hover:text-accent"
        >
          <span>{pickText(HERO_DATA.scrollCue, lang)}</span>
          <ArrowDown className="h-4 w-4 animate-bounce text-accent" />
        </a>
      </div>
    </section>
  );
}
