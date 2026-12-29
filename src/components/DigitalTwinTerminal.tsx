"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { CornerDownLeft, TerminalSquare } from "lucide-react";
import { TERMINAL_FACTS } from "@/data/portfolio";

interface LogEntry {
  id: number;
  kind: "system" | "command" | "output";
  text: string;
}

const BOOT_TEXT =
  "[SYSTEM] Digital Twin CLI ready (deterministic local lookup). Select a command chip or type 'help' and press Enter.";

const PRESET_COMMANDS = [
  "help",
  "whoami",
  "projects",
  "ai-engineering",
  "workflow",
  "experience",
  "skills",
  "contact",
  "clear",
] as const;

function resolveFactCommand(rawInput: string): string {
  const cmd = rawInput.trim().toLowerCase();

  if (cmd === "help") {
    return [
      "Available commands (sourced strictly from verified portfolio data):",
      ...TERMINAL_FACTS.map(
        (fact) => `  ${fact.command.padEnd(11, " ")} — ${fact.description}`
      ),
      "  clear       — Reset terminal log",
    ].join("\n");
  }

  const match = TERMINAL_FACTS.find((fact) => fact.command === cmd);
  if (match) {
    return match.response;
  }

  return `Command '${rawInput.trim()}' not recognized. Try 'help' to see available commands.`;
}

export function DigitalTwinTerminal() {
  const [entries, setEntries] = useState<LogEntry[]>([
    { id: 0, kind: "system", text: BOOT_TEXT },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const nextIdRef = useRef(1);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = logRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries]);

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    if (trimmed.toLowerCase() === "clear") {
      setEntries([
        { id: nextIdRef.current++, kind: "system", text: BOOT_TEXT },
      ]);
      setInputValue("");
      return;
    }

    const outputText = resolveFactCommand(trimmed);
    setEntries((prev) => [
      ...prev,
      { id: nextIdRef.current++, kind: "command", text: trimmed },
      { id: nextIdRef.current++, kind: "output", text: outputText },
    ]);
    setInputValue("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(inputValue);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      e.currentTarget.blur();
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIndex);
      setInputValue(history[nextIndex]);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInputValue("");
      } else {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInputValue(history[nextIndex]);
      }
    }
  };

  return (
    <section
      id="terminal"
      className="scroll-mt-20 border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              06 // Digital Twin
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Interactive Digital Twin CLI
            </h2>
          </div>
          <p id="terminal-hint" className="max-w-sm text-sm text-[var(--text-secondary)]">
            Deterministic CLI backed strictly by verified portfolio records.
            Keyboard-accessible (Tab, Up/Down history, Enter, Escape).
          </p>
        </div>

        {/* Contained Terminal Card */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0A0D14] text-zinc-100 shadow-sm">
          {/* Title Bar */}
          <div className="flex items-center justify-between border-b border-zinc-800/90 bg-[#10141F] px-4 py-2.5">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </div>
            <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-300">
              <TerminalSquare className="h-3.5 w-3.5 text-emerald-400" />
              <span>amit@portfolio:~</span>
            </div>
            <span className="hidden font-mono text-[10px] uppercase tracking-wider text-zinc-400 sm:inline">
              Local Facts
            </span>
          </div>

          {/* Output Log */}
          <div
            ref={logRef}
            role="log"
            aria-live="polite"
            aria-label="Digital Twin terminal output"
            className="h-[260px] space-y-3 overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:h-[300px] sm:p-5 sm:text-[13px]"
          >
            {entries.map((entry) => {
              if (entry.kind === "system") {
                return (
                  <p
                    key={entry.id}
                    className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-emerald-200"
                  >
                    {entry.text}
                  </p>
                );
              }
              if (entry.kind === "command") {
                return (
                  <div key={entry.id} className="flex items-center gap-2 pt-1">
                    <span className="text-emerald-400">amit:~$</span>
                    <span className="text-zinc-100">{entry.text}</span>
                  </div>
                );
              }
              return (
                <pre
                  key={entry.id}
                  className="whitespace-pre-wrap break-words font-mono text-zinc-200 sm:pl-4"
                >
                  {entry.text}
                </pre>
              );
            })}
          </div>

          {/* Tappable Preset Chips */}
          <div className="border-t border-zinc-800/90 bg-[#0E121B] px-4 py-3 sm:px-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                Commands:
              </span>
              {PRESET_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="min-h-[36px] cursor-pointer rounded-md border border-zinc-700 bg-zinc-900 px-3 py-1.5 font-mono text-xs text-zinc-100 transition-colors hover:border-[#3B82F6] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          {/* CLI Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-zinc-800/90 bg-[#07090E] px-4 py-3 font-mono text-xs sm:px-5 sm:text-sm"
          >
            <label htmlFor="digital-twin-cli" className="shrink-0 text-emerald-400">
              amit:~$
            </label>
            <input
              ref={inputRef}
              id="digital-twin-cli"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-describedby="terminal-hint"
              placeholder="Type a command (e.g. help, whoami, projects, workflow)..."
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent text-zinc-100 placeholder:text-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            />
            <button
              type="submit"
              aria-label="Run terminal command"
              className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1 rounded-md border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-100 transition-colors hover:border-[#3B82F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              <span>Run</span>
              <CornerDownLeft className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
