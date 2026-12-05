"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

export function HeroCodeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="relative mx-auto flex h-[340px] w-[340px] shrink-0 items-center justify-center sm:h-[400px] sm:w-[400px]"
    >
      {/* Ambient pulsing glow */}
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute h-72 w-72 rounded-full bg-primary/25 blur-3xl"
      />

      {/* Concentric decorative rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full border border-primary/20 sm:h-80 sm:w-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full border border-primary/10 sm:h-[368px] sm:w-[368px]"
      />

      {/* Centered portrait inside gradient tech ring */}
      <div className="relative z-10 h-60 w-60 rounded-full bg-gradient-to-tr from-primary via-accent to-primary/30 p-1 shadow-2xl shadow-primary/20 sm:h-68 sm:w-68">
        <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-background bg-card">
          <Image
            src="/profile.jpg"
            alt={PROFILE.name}
            fill
            priority
            sizes="(max-width: 640px) 240px, 272px"
            className="object-cover object-[50%_18%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050816]/45 via-transparent to-transparent"
          />
        </div>
      </div>

      {/* Frosted monospace code pill below portrait */}
      <div className="absolute bottom-2 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-xl border border-primary/25 bg-card/90 px-3.5 py-1.5 font-mono text-xs text-muted shadow-lg backdrop-blur-md sm:bottom-3">
        <span className="font-bold text-accent">{"{ }"}</span>{" "}
        <span className="text-foreground/90">class</span>{" "}
        <span className="font-semibold text-foreground">DataDeveloper</span>
      </div>

      {/* Floating corner badges outside face area */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-6 left-2 z-20 rounded-xl border border-primary/25 bg-card/90 px-3 py-1.5 font-mono text-xs font-semibold text-foreground shadow-lg backdrop-blur-md sm:top-8 sm:left-3"
      >
        Python
      </motion.div>

      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-12 right-1 z-20 rounded-xl border border-primary/25 bg-card/90 px-3 py-1.5 font-mono text-xs font-semibold text-accent shadow-lg backdrop-blur-md sm:top-14 sm:right-2"
      >
        SQL
      </motion.div>

      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-3 bottom-14 z-20 rounded-xl border border-primary/25 bg-card/90 px-3 py-1.5 font-mono text-xs font-semibold text-foreground shadow-lg backdrop-blur-md sm:right-4 sm:bottom-16"
      >
        IA
      </motion.div>
    </motion.div>
  );
}
