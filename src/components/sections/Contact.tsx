"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Download, ExternalLink, Loader2, Mail, MapPin, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT_DATA, HERO_DATA, PROFILE, pickText } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

type SubmitStatus = "idle" | "sending" | "sent" | "mailto" | "error";

export function Contact() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [mailtoHref, setMailtoHref] = useState<string>("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return;

    if (PROFILE.contactFormEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(PROFILE.contactFormEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: senderEmail.trim(),
            message: message.trim(),
          }),
        });

        if (!res.ok) {
          setStatus("error");
          return;
        }

        setStatus("sent");
        setName("");
        setSenderEmail("");
        setMessage("");
      } catch {
        setStatus("error");
      }
      return;
    }

    const subject = encodeURIComponent(
      `Contacto Portfolio — ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Nombre: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );

    setMailtoHref(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`);
    setStatus("mailto");
    setName("");
    setSenderEmail("");
    setMessage("");
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={pickText(CONTACT_DATA.eyebrow, lang)}
          title={pickText(CONTACT_DATA.title, lang)}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            {pickText(CONTACT_DATA.subtitle, lang)}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 text-sm text-muted">
            <MapPin className="h-4 w-4 text-accent" />
            <span>{PROFILE.location}</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2.5 rounded-xl border border-primary/30 bg-primary/10 px-5 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary hover:bg-primary hover:text-white"
            >
              <Mail className="h-4 w-4 text-accent" />
              <span>{PROFILE.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/70 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-accent"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>{pickText(CONTACT_DATA.copiedEmail, lang)}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>{pickText(CONTACT_DATA.copyEmail, lang)}</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-border bg-card/70 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-accent"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>github.com/emilianohtoro-dev</span>
            </a>

            {PROFILE.cvUrl && (
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-border bg-card/70 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-accent"
              >
                <Download className="h-4 w-4 text-accent" />
                <span>{pickText(HERO_DATA.ctaCv, lang)}</span>
              </a>
            )}

            {PROFILE.linkedinUrl && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-border bg-card/70 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-accent"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </motion.div>

        {/* Contact Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mx-auto mt-10 max-w-xl"
        >
          <SpotlightCard className="rounded-2xl border border-border bg-card/75 p-6 shadow-lg sm:p-8">
            <h3 className="mb-5 text-lg font-bold text-foreground">
              {pickText(CONTACT_DATA.formTitle, lang)}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
                  >
                    {pickText(CONTACT_DATA.nameLabel, lang)}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={pickText(CONTACT_DATA.namePlaceholder, lang)}
                    className="w-full rounded-xl border border-border bg-background/80 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
                  >
                    {pickText(CONTACT_DATA.emailLabel, lang)}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder={pickText(CONTACT_DATA.emailPlaceholder, lang)}
                    className="w-full rounded-xl border border-border bg-background/80 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  {pickText(CONTACT_DATA.messageLabel, lang)}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={pickText(CONTACT_DATA.messagePlaceholder, lang)}
                  className="w-full resize-y rounded-xl border border-border bg-background/80 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all hover:bg-secondary hover:shadow-lg hover:shadow-primary/30 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{pickText(CONTACT_DATA.sendingLabel, lang)}</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>{pickText(CONTACT_DATA.submitLabel, lang)}</span>
                  </>
                )}
              </button>

              {(status === "sent" || status === "mailto") && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-left text-xs leading-relaxed text-emerald-600 dark:text-emerald-300"
                >
                  <p className="font-semibold">
                    {pickText(CONTACT_DATA.successTitle, lang)}
                  </p>
                  <p className="mt-1">
                    {status === "sent"
                      ? pickText(CONTACT_DATA.successBody, lang)
                      : pickText(CONTACT_DATA.mailtoFallbackBody, lang)}
                  </p>
                  {status === "mailto" && mailtoHref && (
                    <a
                      href={mailtoHref}
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/25 dark:text-emerald-200"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>
                        {lang === "es"
                          ? "Abrir en tu app de correo"
                          : "Open in your email app"}
                      </span>
                    </a>
                  )}
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-left text-xs leading-relaxed text-rose-600 dark:text-rose-300"
                >
                  {pickText(CONTACT_DATA.errorBody, lang)}
                </div>
              )}
            </form>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
