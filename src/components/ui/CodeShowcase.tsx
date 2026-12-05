"use client";

import React, { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type TabId = "python" | "sql" | "workflow";

interface CodeTab {
  id: TabId;
  filename: string;
  caption: { es: string; en: string };
  raw: string;
  render: () => React.ReactNode;
}

const CODE_TABS: CodeTab[] = [
  {
    id: "python",
    filename: "analytics.py",
    caption: {
      es: "Pipeline de métricas tácticas (C.A.D.M. Analytics Pro)",
      en: "Tactical metrics pipeline (C.A.D.M. Analytics Pro)",
    },
    raw: `def compute_player_kpis(pts: int, fga: int, fta: int, val: float, mins: float) -> dict:
    """Calcula True Shooting % y Valoración normalizada a 40 minutos."""
    tsa = 2 * (fga + 0.44 * fta)
    ts_pct = round((pts / tsa) * 100, 1) if tsa > 0 else 0.0
    val_40m = round((val / mins) * 40, 2) if mins > 0 else 0.0
    return {"TS%": ts_pct, "VAL/40m": val_40m}`,
    render: () => (
      <code>
        <span className="text-sky-400">def</span>{" "}
        <span className="text-blue-300">compute_player_kpis</span>(pts:{" "}
        <span className="text-emerald-400">int</span>, fga:{" "}
        <span className="text-emerald-400">int</span>, fta:{" "}
        <span className="text-emerald-400">int</span>, val:{" "}
        <span className="text-emerald-400">float</span>, mins:{" "}
        <span className="text-emerald-400">float</span>) -&gt;{" "}
        <span className="text-emerald-400">dict</span>:{"\n"}
        {"    "}
        <span className="text-slate-400">
          &quot;&quot;&quot;Calcula True Shooting % y Valoración normalizada a 40 minutos.&quot;&quot;&quot;
        </span>
        {"\n"}
        {"    "}tsa = <span className="text-amber-300">2</span> * (fga +{" "}
        <span className="text-amber-300">0.44</span> * fta){"\n"}
        {"    "}ts_pct = <span className="text-blue-300">round</span>((pts / tsa) *{" "}
        <span className="text-amber-300">100</span>,{" "}
        <span className="text-amber-300">1</span>){" "}
        <span className="text-sky-400">if</span> tsa &gt;{" "}
        <span className="text-amber-300">0</span>{" "}
        <span className="text-sky-400">else</span>{" "}
        <span className="text-amber-300">0.0</span>
        {"\n"}
        {"    "}val_40m = <span className="text-blue-300">round</span>((val / mins) *{" "}
        <span className="text-amber-300">40</span>,{" "}
        <span className="text-amber-300">2</span>){" "}
        <span className="text-sky-400">if</span> mins &gt;{" "}
        <span className="text-amber-300">0</span>{" "}
        <span className="text-sky-400">else</span>{" "}
        <span className="text-amber-300">0.0</span>
        {"\n"}
        {"    "}
        <span className="text-sky-400">return</span> {"{"}
        <span className="text-emerald-300">&quot;TS%&quot;</span>: ts_pct,{" "}
        <span className="text-emerald-300">&quot;VAL/40m&quot;</span>: val_40m{"}"}
      </code>
    ),
  },
  {
    id: "sql",
    filename: "queries.sql",
    caption: {
      es: "Agregación de rendimiento y scouting en PostgreSQL",
      en: "PostgreSQL performance & scouting aggregation",
    },
    raw: `SELECT
  p.full_name,
  COUNT(m.match_id) AS games_played,
  ROUND(AVG(m.ts_pct), 1) AS avg_ts_pct,
  ROUND(SUM(m.val) * 40.0 / NULLIF(SUM(m.minutes), 0), 2) AS val_per_40
FROM player_match_stats m
JOIN players p ON p.id = m.player_id
GROUP BY p.full_name
HAVING SUM(m.minutes) >= 40
ORDER BY val_per_40 DESC;`,
    render: () => (
      <code>
        <span className="text-sky-400">SELECT</span>
        {"\n"}
        {"  "}p.full_name,{"\n"}
        {"  "}
        <span className="text-blue-300">COUNT</span>(m.match_id){" "}
        <span className="text-sky-400">AS</span> games_played,{"\n"}
        {"  "}
        <span className="text-blue-300">ROUND</span>(
        <span className="text-blue-300">AVG</span>(m.ts_pct),{" "}
        <span className="text-amber-300">1</span>){" "}
        <span className="text-sky-400">AS</span> avg_ts_pct,{"\n"}
        {"  "}
        <span className="text-blue-300">ROUND</span>(
        <span className="text-blue-300">SUM</span>(m.val) *{" "}
        <span className="text-amber-300">40.0</span> /{" "}
        <span className="text-blue-300">NULLIF</span>(
        <span className="text-blue-300">SUM</span>(m.minutes),{" "}
        <span className="text-amber-300">0</span>),{" "}
        <span className="text-amber-300">2</span>){" "}
        <span className="text-sky-400">AS</span> val_per_40{"\n"}
        <span className="text-sky-400">FROM</span> player_match_stats m{"\n"}
        <span className="text-sky-400">JOIN</span> players p{" "}
        <span className="text-sky-400">ON</span> p.id = m.player_id{"\n"}
        <span className="text-sky-400">GROUP BY</span> p.full_name{"\n"}
        <span className="text-sky-400">HAVING</span>{" "}
        <span className="text-blue-300">SUM</span>(m.minutes) &gt;={" "}
        <span className="text-amber-300">40</span>
        {"\n"}
        <span className="text-sky-400">ORDER BY</span> val_per_40{" "}
        <span className="text-sky-400">DESC</span>;
      </code>
    ),
  },
  {
    id: "workflow",
    filename: "workflow.ai",
    caption: {
      es: "Flujo de automatización asistido por agentes y validación QA",
      en: "AI-agent assisted automation workflow with QA validation",
    },
    raw: `pipeline: "sublisil-and-data-automation"
inputs:
  - source: "system_audio | csv_ledger | match_sheets"
steps:
  - ingest: "Normalize schema & clean missing fields (Python)"
  - assist: "Generate technical guide or KPI summary (AI Agent)"
  - validate: "Run schema assertions & clean-architecture checks"
  - export: ["XLSX", "PDF A4", "PostgreSQL"]`,
    render: () => (
      <code>
        <span className="text-sky-400">pipeline</span>:{" "}
        <span className="text-emerald-300">
          &quot;sublisil-and-data-automation&quot;
        </span>
        {"\n"}
        <span className="text-sky-400">inputs</span>:{"\n"}
        {"  "}- <span className="text-blue-300">source</span>:{" "}
        <span className="text-emerald-300">
          &quot;system_audio | csv_ledger | match_sheets&quot;
        </span>
        {"\n"}
        <span className="text-sky-400">steps</span>:{"\n"}
        {"  "}- <span className="text-blue-300">ingest</span>:{" "}
        <span className="text-emerald-300">
          &quot;Normalize schema &amp; clean missing fields (Python)&quot;
        </span>
        {"\n"}
        {"  "}- <span className="text-blue-300">assist</span>:{" "}
        <span className="text-emerald-300">
          &quot;Generate technical guide or KPI summary (AI Agent)&quot;
        </span>
        {"\n"}
        {"  "}- <span className="text-blue-300">validate</span>:{" "}
        <span className="text-emerald-300">
          &quot;Run schema assertions &amp; clean-architecture checks&quot;
        </span>
        {"\n"}
        {"  "}- <span className="text-blue-300">export</span>: [
        <span className="text-emerald-300">&quot;XLSX&quot;</span>,{" "}
        <span className="text-emerald-300">&quot;PDF A4&quot;</span>,{" "}
        <span className="text-emerald-300">&quot;PostgreSQL&quot;</span>]
      </code>
    ),
  },
];

export function CodeShowcase() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabId>("python");
  const [copied, setCopied] = useState(false);

  const currentTab =
    CODE_TABS.find((tab) => tab.id === activeTab) ?? CODE_TABS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentTab.raw);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="mx-auto mb-16 max-w-3xl overflow-hidden rounded-2xl border border-border bg-[#070d1f] text-slate-100 shadow-xl shadow-primary/5">
      {/* Window header + file tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 bg-[#0b132b] px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>

          <div role="tablist" className="flex flex-wrap items-center gap-1.5">
            {CODE_TABS.map((tab) => {
              const isSelected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg px-3 py-1 font-mono text-xs font-medium transition-colors ${
                    isSelected
                      ? "bg-primary/20 text-blue-300 ring-1 ring-primary/40"
                      : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-200"
                  }`}
                >
                  {tab.filename}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={lang === "es" ? "Copiar código" : "Copy snippet"}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span>{lang === "es" ? "Copiado" : "Copied"}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>{lang === "es" ? "Copiar" : "Copy"}</span>
            </>
          )}
        </button>
      </div>

      {/* Code block */}
      <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed sm:text-[13px]">
        {currentTab.render()}
      </pre>

      {/* Footer caption */}
      <div className="flex items-center gap-2 border-t border-slate-800/80 bg-[#091024] px-4 py-2.5 font-mono text-[11px] text-slate-400">
        <Terminal className="h-3.5 w-3.5 text-blue-400" />
        <span>{currentTab.caption[lang]}</span>
      </div>
    </div>
  );
}
