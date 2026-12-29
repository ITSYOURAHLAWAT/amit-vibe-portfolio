"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, Mail } from "lucide-react";
import { PROOF_STATS, SITE_CONFIG } from "@/data/portfolio";

interface HeroProps {
  hasResume?: boolean;
}

export function Hero({ hasResume = false }: HeroProps) {
  return (
    <section
      id="top"
      className="hero-ambient scroll-mt-20 border-b border-[var(--border-subtle)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8">
          {/* Left Column: Identity, Positioning, CTAs */}
          <div className={SITE_CONFIG.portraitUrl ? "md:col-span-8" : "md:col-span-12"}>
            {/* Availability & Identity Eyebrow */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                <span>{SITE_CONFIG.availability}</span>
              </div>
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                {SITE_CONFIG.name} • {SITE_CONFIG.location}
              </span>
            </div>

            {/* Positioning Headline */}
            <h1 className="font-display mt-5 text-balance text-4xl font-medium tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              AI Engineer &amp;{" "}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#6D28D9] bg-clip-text text-transparent dark:from-[#60A5FA] dark:to-[#A78BFA]">
                AI-First Software Developer
              </span>
            </h1>

            {/* Supporting Value Proposition */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {SITE_CONFIG.valueProposition}
            </p>

            {/* Clear Verified CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <Link
                href="/#work"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              {hasResume ? (
                <a
                  href={SITE_CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <FileText className="h-4 w-4" />
                  <span>Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="Resume PDF coming soon"
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] opacity-70"
                >
                  <FileText className="h-4 w-4" />
                  <span>Resume (Coming Soon)</span>
                </button>
              )}

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <Mail className="h-4 w-4" />
                <span>Contact</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Portrait Photo */}
          {SITE_CONFIG.portraitUrl && (
            <div className="md:col-span-4">
              <div className="mx-auto max-w-[260px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2 shadow-sm md:ml-auto md:mr-0">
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
                <div className="px-2 pb-1 pt-2.5">
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    {SITE_CONFIG.name}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                    {SITE_CONFIG.role}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Evidence-Linked Proof Stats */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_STATS.map((stat) => {
            const linkProps = stat.isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {};

            return (
              <div
                key={stat.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 transition-colors hover:border-[#3B82F6]/40"
              >
                <div>
                  <div className="font-mono text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                    {stat.metric}
                  </div>
                  {stat.secondaryMetric && (
                    <div className="mt-1 font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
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

                {stat.evidenceHref && stat.evidenceLabel && (
                  <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                    <Link
                      href={stat.evidenceHref}
                      {...linkProps}
                      className="inline-flex items-center gap-1 rounded font-mono text-xs font-medium text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    >
                      <span>{stat.evidenceLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
