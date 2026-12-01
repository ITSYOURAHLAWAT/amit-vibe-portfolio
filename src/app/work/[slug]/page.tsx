import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ImageIcon } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CASE_STUDIES, SITE_CONFIG } from "@/data/portfolio";
import { hasResumePdf } from "@/lib/site-assets";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((item) => item.slug === slug);

  if (!study) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${study.title} — Case Study`,
    description: study.summary,
    openGraph: {
      title: `${study.title} | ${SITE_CONFIG.name}`,
      description: study.summary,
    },
  };
}

async function CaseStudyContent({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const studyIndex = CASE_STUDIES.findIndex((item) => item.slug === slug);

  if (studyIndex === -1) {
    notFound();
  }

  const study = CASE_STUDIES[studyIndex];
  const prevStudy =
    CASE_STUDIES[(studyIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const nextStudy = CASE_STUDIES[(studyIndex + 1) % CASE_STUDIES.length];

  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      {/* Back Link */}
      <Link
        href="/#work"
        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#2563EB] hover:underline dark:text-[#3B82F6]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Selected Work</span>
      </Link>

      {/* Header Block */}
      <header className="mt-6 border-b border-[var(--border-subtle)] pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-700 dark:text-slate-300">
          <span>{study.role}</span>
          <span>•</span>
          <span>{study.period}</span>
        </div>

        <h1 className="font-display mt-3 text-balance text-4xl font-medium tracking-tight text-[var(--text-primary)] sm:text-5xl">
          {study.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {study.summary}
        </p>

        {/* Action Links + Stack */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {study.liveUrl && (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          <a
            href={study.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:hover:border-[#3B82F6] dark:hover:text-[#3B82F6]"
          >
            <span>GitHub Repository</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {study.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-xs text-slate-700 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      {/* Screenshot / GIF Frame */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        {study.screenshotPath ? (
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={study.screenshotPath}
              alt={study.screenshotAlt}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="flex aspect-[16/9] w-full flex-col items-center justify-center px-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]">
              <ImageIcon className="h-5 w-5" />
            </div>
            <p className="mt-3 font-mono text-xs font-medium text-[var(--text-primary)]">
              {study.title} Screenshot / Demo GIF
            </p>
            <p className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
              TODO: Add asset under public/images/work/{study.slug}.png
            </p>
          </div>
        )}
      </div>

      {/* Case Study Sections */}
      <div className="mt-12 space-y-12">
        {/* Problem */}
        <section>
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            Problem
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {study.problem}
          </p>
        </section>

        {/* Approach */}
        <section>
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            Approach
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {study.approach}
          </p>
        </section>

        {/* Architecture Diagram */}
        <section>
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            Architecture
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {study.architectureSteps.map((node, idx) => (
              <div
                key={node.step}
                className="relative flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4"
              >
                <div>
                  <div className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#3B82F6]">
                    {node.step}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {node.detail}
                  </p>
                </div>
                {idx < study.architectureSteps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="mt-3 flex justify-end font-mono text-xs text-[var(--text-secondary)] sm:hidden"
                  >
                    ↓
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Results & Metrics */}
        <section>
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            Results &amp; Metrics
          </h2>
          <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
            <div className="font-mono text-sm font-semibold text-[var(--text-primary)]">
              {study.measurableResult}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              How this was measured: {study.measurementNote}
            </p>

            <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-secondary)]">
              {study.results.map((result) => (
                <li key={result} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#3B82F6]" />
                  <span>{result}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Learnings */}
        <section>
          <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
            Learnings
          </h2>
          <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-[var(--text-secondary)]">
            {study.learnings.map((learning) => (
              <li key={learning} className="flex items-start gap-2.5">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-secondary)]" />
                <span>{learning}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Previous / Back / Next Case Study Footer */}
      <nav
        aria-label="Case study pagination"
        className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8"
      >
        <Link
          href={`/work/${prevStudy.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:underline dark:text-[#3B82F6]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Previous: {prevStudy.title}</span>
        </Link>

        <Link
          href="/#work"
          className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          All Selected Work
        </Link>

        <Link
          href={`/work/${nextStudy.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:underline dark:text-[#3B82F6]"
        >
          <span>Next: {nextStudy.title}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </nav>
    </article>
  );
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  const hasResume = hasResumePdf();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
      <Header hasResume={hasResume} />
      <main className="flex-1 py-12 sm:py-16">
        <Suspense
          fallback={
            <div className="mx-auto max-w-4xl px-4 py-12 font-mono text-xs text-[var(--text-secondary)] sm:px-6 lg:px-8">
              Loading case study...
            </div>
          }
        >
          <CaseStudyContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
