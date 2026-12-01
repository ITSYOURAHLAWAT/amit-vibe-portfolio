"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ImageIcon } from "lucide-react";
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
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#2563EB] dark:text-[#3B82F6]">
              01 // Selected Work
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Shipped AI Systems &amp; Case Studies
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[var(--text-secondary)]">
            Three production builds with verifiable benchmarks, architecture
            notes, and evaluation results.
          </p>
        </div>

        {/* 3 Case Study Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CASE_STUDIES.map((study, index) => (
            <motion.article
              key={study.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.3, delay: index * 0.06 }}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] transition-colors hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/50"
            >
              {/* Screenshot / GIF Slot */}
              <Link
                href={`/work/${study.slug}`}
                className="block border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]"
              >
                {study.screenshotPath ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={study.screenshotPath}
                      alt={study.screenshotAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/10] w-full flex-col items-center justify-center px-4 text-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]">
                      <ImageIcon className="h-4 w-4" />
                    </div>
                    <p className="mt-2.5 font-mono text-[11px] font-medium text-[var(--text-primary)]">
                      {study.title} Preview
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                      TODO: Add screenshot/GIF
                    </p>
                  </div>
                )}
              </Link>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 font-mono text-xs text-slate-700 dark:text-slate-300">
                    <span>{study.role}</span>
                    <span>{study.period}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                    <Link
                      href={`/work/${study.slug}`}
                      className="transition-colors hover:text-[#2563EB] dark:hover:text-[#3B82F6]"
                    >
                      {study.title}
                    </Link>
                  </h3>

                  {/* Measurable Result Callout */}
                  <div className="mt-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2">
                    <div className="break-words font-mono text-xs font-semibold text-[var(--text-primary)]">
                      {study.measurableResult}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {study.summary}
                  </p>

                  {/* Compact Stack */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:text-slate-300"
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
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[#2563EB] hover:underline dark:text-[#3B82F6]"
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
                        className="inline-flex items-center gap-0.5 text-[var(--text-secondary)] transition-colors hover:text-[#2563EB] dark:hover:text-[#3B82F6]"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    <a
                      href={study.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-[var(--text-secondary)] transition-colors hover:text-[#2563EB] dark:hover:text-[#3B82F6]"
                    >
                      <span>Repo</span>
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
