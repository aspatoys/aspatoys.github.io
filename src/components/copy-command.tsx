"use client";

import { useEffect, useId } from "react";
import { Check, Copy, Terminal } from "lucide-react";

const copyTimers = new WeakMap<HTMLButtonElement, number>();
let lastAnnouncement = "";
let listenersRegistered = false;

function reportCopyResult(button: HTMLButtonElement, ok: boolean) {
  const tip = button.nextElementSibling as HTMLElement | null;
  const existing = copyTimers.get(button);
  if (existing !== undefined) {
    window.clearTimeout(existing);
  }

  button.removeAttribute("data-copied");
  button.removeAttribute("data-failed");

  let message = ok
    ? button.dataset.copiedText || "Copied"
    : button.dataset.failedText || "Copy failed";

  if (message === lastAnnouncement) {
    message += "\u00A0";
  }
  lastAnnouncement = message;

  if (tip) {
    tip.textContent = "";
  }
  void button.offsetWidth;
  button.setAttribute(ok ? "data-copied" : "data-failed", "");

  window.requestAnimationFrame(() => {
    if (tip) {
      tip.textContent = message;
    }
  });

  const timer = window.setTimeout(() => {
    button.removeAttribute("data-copied");
    button.removeAttribute("data-failed");
    if (tip) {
      tip.textContent = "";
    }
  }, 2000);

  copyTimers.set(button, timer);
}

async function copyFromTarget(button: HTMLButtonElement, target: HTMLElement) {
  const text = target.matches("input, textarea")
    ? (target as HTMLInputElement | HTMLTextAreaElement).value
    : target.innerText.trim();
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    reportCopyResult(button, true);
  } catch {
    reportCopyResult(button, false);
  }
}

function ensureCopyCommandListeners() {
  if (listenersRegistered || typeof window === "undefined") return;
  listenersRegistered = true;

  if ("CommandEvent" in window) {
    document.addEventListener(
      "command",
      (event) => {
        const cmdEvent = event as Event & {
          command?: string;
          source?: EventTarget | null;
        };
        if (
          cmdEvent.command?.startsWith("--copy") &&
          cmdEvent.source instanceof HTMLButtonElement &&
          event.target instanceof HTMLElement
        ) {
          void copyFromTarget(cmdEvent.source, event.target);
        }
      },
      true
    );
  } else {
    document.addEventListener("click", (event) => {
      if (event.defaultPrevented) return;
      const el = event.target;
      if (!(el instanceof Element)) return;
      const button = el.closest('button[command^="--copy"]');
      if (!(button instanceof HTMLButtonElement)) return;
      const targetId = button.getAttribute("commandfor");
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (target) {
        void copyFromTarget(button, target);
      }
    });
  }
}

export function CopyCommand({
  command,
  label,
  ariaLabel,
  copiedText,
  failedText,
  compact = false,
}: {
  command: string;
  label?: string;
  ariaLabel: string;
  copiedText: string;
  failedText: string;
  compact?: boolean;
}) {
  const codeId = useId();

  useEffect(() => {
    ensureCopyCommandListeners();
  }, []);

  const invokerAttrs = {
    command: "--copy",
    commandfor: codeId,
  } as Record<string, string>;

  return (
    <div
      className={`nb-input flex w-full min-w-0 items-center justify-between gap-2 ${
        compact ? "h-9 px-3" : "h-10 px-3.5"
      }`}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden">
        <Terminal
          className="size-3.5 shrink-0 text-cyan-ink"
          aria-hidden="true"
        />
        {label ? (
          <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted sm:inline">
            {label}
          </span>
        ) : null}
        <code
          id={codeId}
          className="block min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-ink select-all"
        >
          {command}
        </code>
      </div>

      <span className="copy-control shrink-0">
        <button
          type="button"
          {...invokerAttrs}
          data-copied-text={copiedText}
          data-failed-text={failedText}
          aria-label={ariaLabel}
          className="copy-trigger inline-flex cursor-pointer items-center justify-center border border-transparent bg-transparent px-2 text-ink-secondary transition-colors hover:bg-elevated hover:text-ink"
        >
          <span className="copy-icon-default inline-flex" aria-hidden="true">
            <Copy className="size-3.5" />
          </span>
          <span
            className="copy-icon-check inline-flex text-cyan-ink"
            aria-hidden="true"
          >
            <Check className="size-3.5" />
          </span>
        </button>
        <span className="copy-tip" role="status" />
      </span>
    </div>
  );
}
