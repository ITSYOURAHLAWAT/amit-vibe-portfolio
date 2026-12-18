"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { EDUCATION, EXPERIENCE } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              04 // Experience &amp; Education
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Production AI &amp; Engineering Experience
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[var(--text-secondary)]">
            Agentic workflows, FastAPI tool-calling microservices, production
            RAG systems, and automated prompt benchmarking.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="mt-10 space-y-6 border-l border-[var(--border-subtle)] pl-6 sm:pl-8">
          {EXPERIENCE.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.28, delay: index * 0.05 }}
              className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg-page)] sm:-left-[39px]"
              />

              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span className="font-mono">{item.organization}</span>
                  </div>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                    {item.role}
                  </h3>
                </div>

                <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]">
                  {item.period}
                </span>
              </div>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.28, delay: 0.08 }}
          className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--accent)]">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                  Education
                </p>
                <h3 className="mt-0.5 text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                  {EDUCATION.institution}
                </p>
                {EDUCATION.certifications.length > 0 && (
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    <span className="font-mono font-medium text-[var(--text-primary)]">
                      Certifications:
                    </span>{" "}
                    {EDUCATION.certifications.join(" • ")}
                  </p>
                )}
              </div>
            </div>

            <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]">
              {EDUCATION.period}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
