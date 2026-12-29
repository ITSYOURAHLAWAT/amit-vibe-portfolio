"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

interface ContactSectionProps {
  hasResume?: boolean;
}

export function ContactSection({ hasResume = false }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
            07 // Contact
          </p>
          <h2 className="font-display mt-2 text-balance text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Let&apos;s Build Something Production-Ready
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Open to AI Engineer, AI Agent Engineer, and AI-First Software
            Developer roles. Reach out directly via email or inspect my code and
            resume.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {/* Mailto Primary */}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
            >
              <Mail className="h-4 w-4" />
              <span>Email {SITE_CONFIG.email}</span>
            </a>

            {/* Copy Email Button */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-transparent px-4 py-2.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy email</span>
                </>
              )}
            </button>

            {/* LinkedIn */}
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {/* GitHub */}
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {/* Resume PDF */}
            {hasResume ? (
              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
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
                className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] opacity-70"
              >
                <FileText className="h-4 w-4" />
                <span>Resume PDF (Coming Soon)</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
