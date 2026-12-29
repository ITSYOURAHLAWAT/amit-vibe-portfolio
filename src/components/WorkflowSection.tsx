"use client";

import { ShieldCheck, Sparkles } from "lucide-react";
import { WORKFLOW_DISTINCTION, WORKFLOW_STAGES } from "@/data/portfolio";

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="scroll-mt-20 border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              03 // Responsible AI-Assisted Development
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
              How I Build with AI
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            A disciplined eight-stage workflow that uses AI coding agents for
            execution speed while keeping architecture, code review, testing,
            and debugging strictly under human ownership.
          </p>
        </div>

        {/* 8-Stage Concrete Workflow */}
        <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STAGES.map((stage, index) => (
            <li
              key={stage.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4.5 transition-colors hover:border-[#3B82F6]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-7 items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                    {stage.step}
                  </span>
                  {index < WORKFLOW_STAGES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      →
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:text-base">
                  {stage.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                  {stage.description}
                </p>
              </div>

              <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Applied in
                </span>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
                  {stage.evidence}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Responsible AI Engineering Distinction */}
        <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6">
          <div className="flex flex-col gap-5 md:grid md:grid-cols-12 md:items-start">
            <div className="md:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6D28D9] dark:text-[#A78BFA]">
                Engineering Standard
              </p>
              <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                {WORKFLOW_DISTINCTION.heading}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-8">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text-secondary)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Unreviewed Code Generation</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {WORKFLOW_DISTINCTION.promptingSummary}
                </p>
              </div>

              <div className="rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/5 p-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Responsible AI-Assisted Engineering</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                  {WORKFLOW_DISTINCTION.engineeringSummary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
