import Link from "next/link";
import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-10">
      <div className="mx-auto flex max-w-5xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="font-display text-lg font-semibold text-[var(--text-primary)]">
            {SITE_CONFIG.name}
          </div>
          <p className="mt-1 font-mono text-xs text-slate-700 dark:text-slate-300">
            Last updated: December 2026 • © 2026 {SITE_CONFIG.name}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[var(--text-secondary)]"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#2563EB] dark:hover:text-[#3B82F6]"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#2563EB] dark:hover:text-[#3B82F6]"
          >
            GitHub
          </a>
          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#2563EB] dark:hover:text-[#3B82F6]"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
