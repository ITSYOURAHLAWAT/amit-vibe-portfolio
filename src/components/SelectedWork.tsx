"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, Play } from "lucide-react";
import { CASE_STUDIES } from "@/data/portfolio";

export function SelectedWork() {
  const [primaryProject, ...secondaryProjects] = CASE_STUDIES;

  return (
    <section
      id="work"
      className="scroll-mt-20 border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              01 // Selected Work
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Featured AI Systems &amp; Case Studies
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[var(--text-secondary)]">
            Led by CriticAI—my primary multi-agent engineering build—alongside
            shipped full-stack and grounded RAG applications.
          </p>
        </div>

        {/* Primary Featured Project Card: CriticAI */}
        {primaryProject && (
          <article className="mt-10 overflow-hidden rounded-2xl border border-[#3B82F6]/35 bg-[var(--bg-card)] shadow-sm transition-colors hover:border-[#3B82F6]/60">
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-[#3B82F6]/40 bg-[#3B82F6]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                    Primary Featured Project
                  </span>
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    {primaryProject.role} • {primaryProject.period}
                  </span>
                </div>

                <Link
                  href="/#ai-assisted-engineering"
                  className="rounded font-mono text-xs text-[#6D28D9] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] dark:text-[#A78BFA]"
                >
                  See AI-Assisted Upgrade Case Study →
                </Link>
              </div>

              <h3 className="font-display mt-3 text-balance text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-3xl">
                <Link
                  href={`/work/${primaryProject.slug}`}
                  className="rounded transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  {primaryProject.title}
                </Link>
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {primaryProject.summary}
              </p>

              {/* Action Buttons: Live Demo, Try Demo (No API Key), GitHub, Case Study */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {primaryProject.liveUrl && (
                  <a
                    href={primaryProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                {primaryProject.demoUrl && (
                  <a
                    href={primaryProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] dark:text-emerald-300"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>{primaryProject.demoLabel ?? "Try Demo (No API Key)"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                <a
                  href={primaryProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span>{primaryProject.repoLabel ?? "GitHub"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <Link
                  href={`/work/${primaryProject.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-transparent px-4 py-2.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span>Full Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Stack + Measured Result */}
              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-5 md:grid-cols-12">
                <div className="md:col-span-5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Technology Stack
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {primaryProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-7">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Architecture &amp; Key Outcome
                  </div>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                    {primaryProject.measurableResult}
                  </p>
                </div>
              </div>

              {/* Always-Accessible Multi-Agent Architecture Steps */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {primaryProject.architectureSteps.map((node) => (
                  <div
                    key={node.step}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5"
                  >
                    <div className="font-mono text-xs font-semibold text-[var(--accent)]">
                      {node.step}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Expandable Technical Breakdown */}
              {primaryProject.deepDive && (
                <details className="group mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
                    <span className="font-mono">
                      Expand CriticAI Architecture &amp; Multi-Agent Evaluation Breakdown
                    </span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] p-4 text-xs leading-relaxed text-[var(--text-secondary)] sm:grid-cols-2">
                    <div>
                      <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                        Problem Solved
                      </h4>
                      <p className="mt-1">{primaryProject.deepDive.problemSolved}</p>
                    </div>
                    <div>
                      <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                        Multi-Agent Review &amp; Debate
                      </h4>
                      <p className="mt-1">{primaryProject.deepDive.reviewAndDebate}</p>
                    </div>
                    <div>
                      <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                        Disagreement &amp; Final Judge
                      </h4>
                      <p className="mt-1">
                        {primaryProject.deepDive.disagreementAndJudging}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                        RAG Eval, Prompt Opt &amp; Red-Teaming
                      </h4>
                      <p className="mt-1">
                        {primaryProject.deepDive.platformCapabilities}
                      </p>
                    </div>
                    <div className="sm:col-span-2">
                      <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                        Architecture &amp; Stack
                      </h4>
                      <p className="mt-1">
                        {primaryProject.deepDive.architectureAndTech}
                      </p>
                    </div>
                  </div>
                </details>
              )}
            </div>
          </article>
        )}

        {/* Secondary Featured Projects: BreatheWise AI & ShopifyGuard-RAG */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {secondaryProjects.map((study) => (
            <article
              key={study.slug}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] transition-colors hover:border-[#3B82F6]/50"
            >
              {/* Screenshot / GIF Slot (rendered only when asset exists) */}
              {study.screenshotPath && (
                <Link
                  href={`/work/${study.slug}`}
                  className="block border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={study.screenshotPath}
                      alt={study.screenshotAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </div>
                </Link>
              )}

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 font-mono text-xs text-[var(--text-secondary)]">
                    <span>{study.role}</span>
                    <span>{study.period}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    <Link
                      href={`/work/${study.slug}`}
                      className="rounded transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    >
                      {study.title}
                    </Link>
                  </h3>

                  {/* Real Outcome / Measured Result */}
                  <div className="mt-3 rounded-lg border border-[#3B82F6]/25 bg-[var(--bg-subtle)] px-3 py-2">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                      Measured Outcome
                    </div>
                    <div className="mt-0.5 break-words font-mono text-xs font-semibold text-[var(--text-primary)]">
                      {study.measurableResult}
                    </div>
                  </div>

                  {/* Problem */}
                  <div className="mt-4">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                      Problem
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                      {study.problem}
                    </p>
                  </div>

                  {/* My Verified Contribution */}
                  <div className="mt-3.5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                      My Verified Contribution
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)] sm:text-[13px]">
                      {study.contribution}
                    </p>
                  </div>

                  {/* Architecture Steps */}
                  <div className="mt-3.5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                      Architecture
                    </div>
                    <p className="mt-1 font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
                      {study.architectureSteps
                        .map((s) => s.step.replace(/^\d+\.\s*/, ""))
                        .join(" → ")}
                    </p>
                  </div>

                  {/* Stack */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Links */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <Link
                    href={`/work/${study.slug}`}
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded text-xs font-semibold text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <span>Read case study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <div className="flex items-center gap-3 font-mono text-xs">
                    {study.liveUrl && (
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 rounded text-emerald-600 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] dark:text-emerald-400"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    <a
                      href={study.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 rounded text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    >
                      <span>{study.repoLabel ?? "GitHub"}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
