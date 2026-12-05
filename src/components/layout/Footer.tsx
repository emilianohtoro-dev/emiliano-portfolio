"use client";

import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FOOTER_DATA, PROFILE, pickText } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="border-t border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <a
              href="#"
              className="text-xl font-bold tracking-tight text-foreground"
            >
              {PROFILE.initials}
              <span className="text-accent">.</span>
            </a>
            <p className="mt-2 text-sm text-muted">
              {pickText(FOOTER_DATA.tagline, lang)}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted transition-colors hover:border-primary/40 hover:text-accent"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted transition-colors hover:border-primary/40 hover:text-accent"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            {PROFILE.linkedinUrl && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted transition-colors hover:border-primary/40 hover:text-accent"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            )}
            <a
              href="#"
              aria-label={pickText(FOOTER_DATA.backToTop, lang)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted transition-colors hover:border-primary/40 hover:text-accent"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted md:text-left">
          © 2026 {PROFILE.name}.{" "}
          {pickText(FOOTER_DATA.rights, lang)}
        </div>
      </div>
    </footer>
  );
}
