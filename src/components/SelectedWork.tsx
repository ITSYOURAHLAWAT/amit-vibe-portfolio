"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/portfolio";

export function SelectedWork() {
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
              Featured AI Products &amp; Systems
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[var(--text-secondary)]">
            Three builds prioritized by end-to-end product execution,
            multi-agent code review, and grounded evaluation results.
          </p>
        </div>

        {/* 3 Case Study Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CASE_STUDIES.map((study, index) => (
            <motion.article
              key={study.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.28, delay: index * 0.05 }}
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
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </div>
                </Link>
              )}

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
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
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
