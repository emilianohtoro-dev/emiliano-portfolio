"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Layers, Sparkles, Star, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  PROJECTS,
  PROJECTS_HEADER,
  PROJECT_FILTERS,
  pickText,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { AlternatingTimeline } from "@/components/ui/AlternatingTimeline";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

type FilterValue = "all" | ProjectCategory;

export function Projects() {
  const { lang } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [hasFiltered, setHasFiltered] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [starsByRepo, setStarsByRepo] = useState<Record<string, number | null>>(
    {}
  );

  useEffect(() => {
    let active = true;
    const repos = PROJECTS.map((p) => p.repo).filter(
      (repo): repo is string => Boolean(repo)
    );

    Promise.all(
      repos.map(async (repo) => {
        try {
          const res = await fetch(
            `/api/github-stats?repo=${encodeURIComponent(repo)}`
          );
          if (!res.ok) return [repo, null] as const;
          const json = (await res.json()) as { stars?: number | null };
          return [
            repo,
            typeof json.stars === "number" ? json.stars : null,
          ] as const;
        } catch {
          return [repo, null] as const;
        }
      })
    ).then((entries) => {
      if (!active) return;
      setStarsByRepo(Object.fromEntries(entries));
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((project) =>
      project.categories.includes(activeFilter)
    );
  }, [activeFilter]);

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={pickText(PROJECTS_HEADER.eyebrow, lang)}
          title={pickText(PROJECTS_HEADER.title, lang)}
        />

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label={pickText(PROJECTS_HEADER.title, lang)}
          className="mb-14 flex flex-wrap justify-center gap-2.5"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setHasFiltered(true);
                  setActiveFilter(filter.value);
                }}
                className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
                  isSelected
                    ? "border-primary bg-primary text-white shadow-md shadow-primary/25"
                    : "border-border bg-card/70 text-muted hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {pickText(filter.label, lang)}
              </button>
            );
          })}
        </div>

        <AlternatingTimeline
          key={activeFilter}
          immediate={hasFiltered}
          items={filteredProjects}
          getKey={(project) => project.id}
          renderItem={(project) => {
            const stars = project.repo ? starsByRepo[project.repo] : null;
            return (
              <SpotlightCard
                as="article"
                className="group rounded-2xl border border-border bg-card/70 p-5 transition-all hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
              >
                {/* Banner SVG */}
                <div className="relative mb-5 h-44 w-full overflow-hidden rounded-xl border border-border/80 bg-[#050816]">
                  <Image
                    src={project.banner}
                    alt={pickText(project.title, lang)}
                    fill
                    sizes="(max-width: 768px) 100vw, 520px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {project.statusBadge && (
                    <span className="absolute top-3 right-3 rounded-full border border-primary/40 bg-[#050816]/85 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-accent backdrop-blur-sm">
                      {pickText(project.statusBadge, lang)}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-foreground">
                  {pickText(project.title, lang)}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {pickText(project.description, lang)}
                </p>

                {/* Tech pills */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-background/60 px-3 py-1 font-mono text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action links & case study button */}
                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border/80 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-accent transition-colors hover:border-primary hover:bg-primary hover:text-white"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>{pickText(PROJECTS_HEADER.detailsLabel, lang)}</span>
                  </button>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground transition-colors hover:text-accent"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>{pickText(PROJECTS_HEADER.codeLabel, lang)}</span>
                    </a>
                  )}

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-colors hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{pickText(PROJECTS_HEADER.demoLabel, lang)}</span>
                    </a>
                  )}

                  {typeof stars === "number" && (
                    <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-border bg-background/60 px-2.5 py-0.5 font-mono text-xs text-muted">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span>{stars}</span>
                    </span>
                  )}
                </div>
              </SpotlightCard>
            );
          }}
        />
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={pickText(PROJECTS_HEADER.closeLabel, lang)}
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background/80 text-muted transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative mb-6 h-48 w-full overflow-hidden rounded-xl border border-border bg-[#050816]">
                <Image
                  src={selectedProject.banner}
                  alt={pickText(selectedProject.title, lang)}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                />
              </div>

              <h3
                id="case-study-title"
                className="text-2xl font-bold text-foreground"
              >
                {pickText(selectedProject.title, lang)}
              </h3>

              <div className="mt-3 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs font-medium text-accent"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    {pickText(PROJECTS_HEADER.challengeTitle, lang)}
                  </h4>
                  <p className="text-sm leading-relaxed text-muted">
                    {pickText(selectedProject.caseStudy.challenge, lang)}
                  </p>
                </div>

                <div>
                  <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    {pickText(PROJECTS_HEADER.architectureTitle, lang)}
                  </h4>
                  <p className="text-sm leading-relaxed text-muted">
                    {pickText(selectedProject.caseStudy.architecture, lang)}
                  </p>
                </div>

                <div>
                  <h4 className="mb-2 flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{pickText(PROJECTS_HEADER.highlightsTitle, lang)}</span>
                  </h4>
                  <ul className="space-y-2 text-sm text-muted">
                    {selectedProject.caseStudy.highlights[lang].map(
                      (highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{highlight}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              {(selectedProject.repoUrl || selectedProject.demoUrl) && (
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/70 px-4 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-accent"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>{pickText(PROJECTS_HEADER.codeLabel, lang)}</span>
                    </a>
                  )}
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-secondary"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>{pickText(PROJECTS_HEADER.demoLabel, lang)}</span>
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
