"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              03 // Capabilities
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Core Stack Tied to Shipped Work
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[var(--text-secondary)]">
            Verified tools and engineering capabilities linked directly to
            shipped products, evaluations, and production workflows.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, index) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.28, delay: index * 0.05 }}
              className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6 transition-colors hover:border-[#3B82F6]/40"
            >
              <div>
                <h3 className="text-base font-semibold tracking-tight text-[var(--text-primary)]">
                  {group.category}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {group.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-[var(--border-subtle)] pt-3.5">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Applied in:
                </span>
                <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
                  {group.relatedWork.map((work) => (
                    <Link
                      key={work.slug}
                      href={`/work/${work.slug}`}
                      className="inline-flex items-center gap-0.5 rounded font-mono text-xs font-medium text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    >
                      <span>{work.title}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
