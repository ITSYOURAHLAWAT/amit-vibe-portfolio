"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, User } from "lucide-react";
import { PROOF_STATS, SITE_CONFIG } from "@/data/portfolio";

interface HeroProps {
  hasResume?: boolean;
}

export function Hero({ hasResume = false }: HeroProps) {
  return (
    <section
      id="top"
      className="scroll-mt-20 border-b border-[var(--border-subtle)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-8">
          {/* Left Column: Identity, Value Prop, CTAs */}
          <div className="md:col-span-8">
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
              <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              <span>{SITE_CONFIG.availability}</span>
            </div>

            {/* Display Name (Newsreader) */}
            <h1 className="font-display mt-5 text-balance text-4xl font-medium tracking-tight text-[var(--text-primary)] sm:text-6xl">
              {SITE_CONFIG.name}
            </h1>

            <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-[#2563EB] dark:text-[#3B82F6] sm:text-sm">
              {SITE_CONFIG.role} • {SITE_CONFIG.location}
            </p>

            {/* One-line Value Proposition */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {SITE_CONFIG.valueProposition}
            </p>

            {/* Primary (Filled Signal Cobalt) & Secondary (Outlined) CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
              >
                <span>Contact</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              {hasResume ? (
                <a
                  href={SITE_CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-transparent px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:hover:border-[#3B82F6] dark:hover:text-[#3B82F6]"
                >
                  <FileText className="h-4 w-4" />
                  <span>Resume PDF</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="Resume PDF coming soon"
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-transparent px-5 py-2.5 text-sm font-medium text-[var(--text-secondary)] opacity-70"
                >
                  <FileText className="h-4 w-4" />
                  <span>Resume PDF (Coming Soon)</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Portrait Photo Slot */}
          <div className="md:col-span-4">
            <div className="mx-auto max-w-[260px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2 shadow-sm md:ml-auto md:mr-0">
              {SITE_CONFIG.portraitUrl ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[var(--bg-subtle)]">
                  <Image
                    src={SITE_CONFIG.portraitUrl}
                    alt={`${SITE_CONFIG.name} portrait`}
                    fill
                    priority
                    sizes="(max-width: 768px) 260px, 260px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]">
                    <User className="h-5 w-5" />
                  </div>
                  <p className="mt-3 font-mono text-[11px] font-medium text-[var(--text-primary)]">
                    TODO: Portrait Photo
                  </p>
                  <p className="mt-1 font-mono text-[10px] leading-relaxed text-[var(--text-secondary)]">
                    Add public/images/amit-portrait.jpg
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3 Evidence-Linked Proof Stats */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {PROOF_STATS.map((stat) => {
            const linkProps = stat.isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {};

            return (
              <div
                key={stat.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5"
              >
                <div>
                  <div className="font-mono text-lg font-semibold tracking-tight text-[var(--text-primary)] sm:text-xl">
                    {stat.metric}
                  </div>
                  {stat.secondaryMetric && (
                    <div className="mt-1 font-mono text-xs font-medium text-[var(--text-secondary)]">
                      {stat.secondaryMetric}
                    </div>
                  )}
                  <div className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
                    {stat.label}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {stat.measurementNote}
                  </p>
                </div>

                <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                  <Link
                    href={stat.evidenceHref}
                    {...linkProps}
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#2563EB] hover:underline dark:text-[#3B82F6]"
                  >
                    <span>{stat.evidenceLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
