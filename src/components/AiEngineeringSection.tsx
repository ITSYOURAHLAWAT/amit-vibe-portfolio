"use client";

import { Bot, Bug, CheckCircle2, Cpu, Gauge, UserCheck } from "lucide-react";
import { AI_ENGINEERING_CASE_STUDY } from "@/data/portfolio";

export function AiEngineeringSection() {
  const cs = AI_ENGINEERING_CASE_STUDY;

  return (
    <section
      id="ai-assisted-engineering"
      className="scroll-mt-20 border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#6D28D9] dark:text-[#A78BFA]">
              02 // AI-Assisted Engineering Case Study
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {cs.title}
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            {cs.subtitle}
          </p>
        </div>

        {/* Important Architectural Distinction Callout */}
        <div className="mt-8 rounded-2xl border border-[#3B82F6]/30 bg-[var(--bg-card)] p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              System vs. Tooling Distinction
            </span>
            <div className="flex flex-wrap gap-1.5">
              {cs.externalAgents.map((agent) => (
                <span
                  key={agent}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                >
                  External Agent: {agent}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text-primary)]">
                <Cpu className="h-4 w-4 text-[var(--accent)]" />
                <span>Inside CriticAI (Product Runtime)</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {cs.distinction.productRole}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text-primary)]">
                <Bot className="h-4 w-4 text-[#6D28D9] dark:text-[#A78BFA]" />
                <span>External Coding Agents (Development)</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {cs.distinction.externalAgentRole}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
            {cs.distinction.ownershipNote}
          </p>
        </div>

        {/* My Responsibility vs Coding Agents' Contributions */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-[var(--accent)]" />
              <h3 className="text-base font-semibold tracking-tight text-[var(--text-primary)]">
                My Responsibility (Engineering Ownership)
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {cs.myResponsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Bot className="h-4 w-4 text-[#6D28D9] dark:text-[#A78BFA]" />
              <h3 className="text-base font-semibold tracking-tight text-[var(--text-primary)]">
                Coding Agents&apos; Contributions (Codex &amp; Antigravity)
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {cs.agentContributions.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6D28D9] dark:bg-[#A78BFA]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Performance Improvement + Real Debugging Example */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Before / After Metric */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                <Gauge className="h-4 w-4" />
                <span>Measured Performance</span>
              </div>
              <h3 className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                {cs.performanceMetric.label}
              </h3>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Before
                  </span>
                  <div className="mt-1 font-mono text-xl font-semibold text-[var(--text-secondary)] line-through decoration-rose-500/60">
                    {cs.performanceMetric.before}
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    After
                  </span>
                  <div className="mt-1 font-mono text-xl font-semibold text-[var(--text-primary)]">
                    {cs.performanceMetric.after}
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
              {cs.performanceMetric.note}
            </p>
          </div>

          {/* Real Debugging Example */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400">
              <Bug className="h-4 w-4" />
              <span>Real Debugging Example</span>
            </div>
            <h3 className="mt-2 text-base font-semibold text-[var(--text-primary)]">
              {cs.debuggingExample.title}
            </h3>

            <dl className="mt-4 space-y-3 text-xs leading-relaxed sm:text-sm">
              <div>
                <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Issue Observed
                </dt>
                <dd className="mt-0.5 text-[var(--text-secondary)]">
                  {cs.debuggingExample.symptom}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Root Cause
                </dt>
                <dd className="mt-0.5 font-mono text-xs text-[var(--text-primary)]">
                  {cs.debuggingExample.rootCause}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Resolution &amp; Local Verification
                </dt>
                <dd className="mt-0.5 text-[var(--text-primary)]">
                  {cs.debuggingExample.resolution}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* 4 Practical Engineering Stages */}
        <div className="mt-6">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
            Four-Stage Upgrade Execution
          </h3>
          <ol className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cs.stages.map((stage) => (
              <li
                key={stage.step}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4"
              >
                <span className="inline-flex h-6 items-center rounded border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 font-mono text-[11px] font-semibold text-[var(--accent)]">
                  Stage {stage.step}
                </span>
                <h4 className="mt-2.5 text-sm font-semibold text-[var(--text-primary)]">
                  {stage.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {stage.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
