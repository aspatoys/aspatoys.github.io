"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";

import type { Locale } from "@/lib/site-content";

const STORAGE_KEY = "color-scheme";

type SchemeCopy = {
  switchToLight: string;
  switchToDark: string;
  lightLabel: string;
  darkLabel: string;
};

const COPY: Record<Locale, SchemeCopy> = {
  zh: {
    switchToLight: "切换到浅色外观",
    switchToDark: "切换到深色外观",
    lightLabel: "浅色外观",
    darkLabel: "深色外观",
  },
  en: {
    switchToLight: "Switch to light theme",
    switchToDark: "Switch to dark theme",
    lightLabel: "Light",
    darkLabel: "Dark",
  },
};

function getColorSchemeMeta(): HTMLMetaElement | null {
  if (typeof document === "undefined") return null;
  let meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "color-scheme";
    meta.content = "light dark";
    document.head.appendChild(meta);
  }
  return meta;
}

function readStoredScheme(): "light" | "dark" | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw === "light" || raw === "dark" ? raw : null;
  } catch {
    return null;
  }
}

function applyScheme(stored: "light" | "dark" | null) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (stored === "light" || stored === "dark") {
    root.dataset.colorScheme = stored;
    root.style.colorScheme = stored;
  } else {
    delete root.dataset.colorScheme;
    root.style.colorScheme = "";
  }
  const meta = getColorSchemeMeta();
  if (meta) {
    meta.content = stored ?? "light dark";
  }
}

function getSystemScheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/**
 * Two-state theme toggle following modern color-scheme guidance:
 * - Defaults to system preference ("light dark", nothing stored)
 * - Clicking switches to the opposite of the currently rendered scheme
 * - Stores literal override only when differing from system preference;
 *   removes stored entry when toggling back to match system preference
 * - Syncs across tabs via `storage` event without retroactively clearing overrides
 */
export function ThemeToggle({
  locale,
  variant = "icon",
}: {
  locale: Locale;
  variant?: "icon" | "row";
}) {
  const copy = COPY[locale];

  useEffect(() => {
    applyScheme(readStoredScheme());

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const next =
        event.newValue === "light" || event.newValue === "dark"
          ? event.newValue
          : null;
      applyScheme(next);
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  function handleToggle() {
    const system = getSystemScheme();
    const attrOverride =
      typeof document !== "undefined"
        ? document.documentElement.dataset.colorScheme
        : undefined;
    const currentOverride =
      attrOverride === "light" || attrOverride === "dark"
        ? attrOverride
        : readStoredScheme();
    const rendered = currentOverride ?? system;
    const target: "light" | "dark" = rendered === "dark" ? "light" : "dark";

    const nextStored = target === system ? null : target;
    try {
      if (nextStored) {
        localStorage.setItem(STORAGE_KEY, nextStored);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Storage may be blocked; still apply for current session.
    }

    applyScheme(nextStored);
  }

  if (variant === "row") {
    return (
      <button
        type="button"
        onClick={handleToggle}
        className="nb-btn nb-btn-secondary flex w-full items-center justify-between px-3 py-2 text-xs text-ink-secondary"
      >
        <span className="theme-show-in-dark items-center gap-2">
          <Sun className="size-3.5 shrink-0 text-cyan-ink" aria-hidden="true" />
          <span>{copy.switchToLight}</span>
        </span>
        <span className="theme-show-in-light items-center gap-2">
          <Moon
            className="size-3.5 shrink-0 text-cyan-ink"
            aria-hidden="true"
          />
          <span>{copy.switchToDark}</span>
        </span>
        <span className="theme-show-in-dark font-mono text-[10px] text-ink-muted">
          {copy.darkLabel}
        </span>
        <span className="theme-show-in-light font-mono text-[10px] text-ink-muted">
          {copy.lightLabel}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="nb-btn nb-btn-secondary size-8 text-ink-secondary"
    >
      <span
        className="theme-show-in-dark items-center justify-center"
        title={copy.switchToLight}
      >
        <Sun className="size-3.5 text-cyan-ink" aria-hidden="true" />
        <span className="sr-only">{copy.switchToLight}</span>
      </span>
      <span
        className="theme-show-in-light items-center justify-center"
        title={copy.switchToDark}
      >
        <Moon className="size-3.5 text-cyan-ink" aria-hidden="true" />
        <span className="sr-only">{copy.switchToDark}</span>
      </span>
    </button>
  );
}
