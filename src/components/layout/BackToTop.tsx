"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FOOTER_DATA, pickText } from "@/data/portfolio";

export function BackToTop() {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href="#"
      aria-label={pickText(FOOTER_DATA.backToTop, lang)}
      className="fixed right-5 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 bg-card/90 text-accent shadow-lg shadow-primary/15 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-white"
    >
      <ArrowUp className="h-4 w-4" />
    </a>
  );
}
