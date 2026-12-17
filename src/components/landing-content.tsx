"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  AudioWaveform,
  BookOpen,
  Boxes,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  Layers,
  Package,
  Palette,
  ShieldCheck,
  Smartphone,
  Store,
  Terminal,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  FaAndroid,
  FaApple,
  FaGithub,
  FaLinux,
  FaWindows,
} from "react-icons/fa6";

import { CopyCommand } from "@/components/copy-command";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { buttonClassName } from "@/components/ui/button-styles";
import { RevealBlock } from "@/components/ui/motion-primitives";
import type { EcosystemReleases } from "@/lib/releases";
import {
  LINKS,
  SITE_COPY,
  type CoreProjectItem,
  type EcosystemRepoItem,
  type HighlightBullet,
  type Locale,
  type QuickRouteItem,
  type QuickStartStep,
} from "@/lib/site-content";

type IconTone = "magenta" | "cyan" | "neutral";

function detectMobileDevice(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return false;
  }

  const uaData = (navigator as Navigator & { userAgentData?: { mobile?: boolean } })
    .userAgentData;
  if (typeof uaData?.mobile === "boolean" && uaData.mobile) {
    return true;
  }

  if (
    /Android|iPhone|iPad|iPod|Mobile|HarmonyOS|OpenHarmony|Windows Phone/i.test(
      navigator.userAgent
    )
  ) {
    return true;
  }

  return (
    window.matchMedia("(pointer: coarse)").matches && window.innerWidth < 768
  );
}

function IconBox({
  tone = "neutral",
  size = "md",
  children,
}: {
  tone?: IconTone;
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}) {
  const toneClasses: Record<IconTone, string> = {
    magenta:
      "border-[var(--theme-primary)]/40 bg-accent-subtle text-accent-ink",
    cyan: "border-[var(--theme-secondary)]/45 bg-cyan-subtle text-cyan-ink",
    neutral: "border-line bg-elevated text-ink",
  };
  const sizeClasses = {
    sm: "size-8",
    md: "size-9",
    lg: "size-11",
  };
  return (
    <span
      className={`grid shrink-0 place-items-center border ${sizeClasses[size]} ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}

function renderQuickRouteIcon(icon: QuickRouteItem["icon"]) {
  switch (icon) {
    case "windows":
      return <FaWindows className="size-4" aria-hidden="true" />;
    case "android":
      return <FaAndroid className="size-4" aria-hidden="true" />;
    case "cpu":
      return <Cpu className="size-4" aria-hidden="true" />;
    case "store":
      return <Store className="size-4" aria-hidden="true" />;
    case "replay":
      return <Activity className="size-4" aria-hidden="true" />;
  }
}

function renderHighlightIcon(icon: HighlightBullet["icon"], tone: "magenta" | "cyan") {
  const cls =
    tone === "magenta"
      ? "size-3.5 shrink-0 text-accent-ink"
      : "size-3.5 shrink-0 text-cyan-ink";

  switch (icon) {
    case "replay":
      return <Activity className={cls} aria-hidden="true" />;
    case "palette":
      return <Palette className={cls} aria-hidden="true" />;
    case "mobile":
      return <Smartphone className={cls} aria-hidden="true" />;
    case "zap":
      return <Zap className={cls} aria-hidden="true" />;
    case "boxes":
      return <Boxes className={cls} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "store":
      return <Store className={cls} aria-hidden="true" />;
  }
}

function renderRepoIcon(icon: EcosystemRepoItem["icon"]): {
  tone: IconTone;
  node: ReactNode;
} {
  switch (icon) {
    case "android":
      return {
        tone: "cyan",
        node: <FaAndroid className="size-4" aria-hidden="true" />,
      };
    case "ios":
      return {
        tone: "neutral",
        node: <FaApple className="size-4" aria-hidden="true" />,
      };
    case "linux":
      return {
        tone: "neutral",
        node: <FaLinux className="size-4" aria-hidden="true" />,
      };
    case "workbench":
      return {
        tone: "magenta",
        node: <Layers className="size-4" aria-hidden="true" />,
      };
    case "spectator":
      return {
        tone: "cyan",
        node: <Eye className="size-4" aria-hidden="true" />,
      };
    case "replay":
      return {
        tone: "magenta",
        node: <AudioWaveform className="size-4" aria-hidden="true" />,
      };
  }
}

function renderQuickStartIcon(icon: QuickStartStep["icon"]): {
  tone: IconTone;
  node: ReactNode;
} {
  switch (icon) {
    case "windows":
      return {
        tone: "magenta",
        node: <FaWindows className="size-4" aria-hidden="true" />,
      };
    case "android":
      return {
        tone: "cyan",
        node: <FaAndroid className="size-4" aria-hidden="true" />,
      };
    case "apple":
      return {
        tone: "neutral",
        node: <FaApple className="size-4" aria-hidden="true" />,
      };
    case "dev":
      return {
        tone: "cyan",
        node: <Code2 className="size-4" aria-hidden="true" />,
      };
  }
}

function ServicePreviewTile({ id }: { id: "forge" | "replay" }) {
  if (id === "forge") {
    return (
      <div
        aria-hidden="true"
        className="w-full max-w-[232px] border border-line bg-surface"
      >
        <div className="flex items-center justify-between border-b border-line bg-elevated px-2.5 py-1.5">
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 bg-accent" />
            <span className="size-1.5 bg-cyan" />
            <span className="font-mono text-[9px] text-ink-muted">
              forge.hiynet.com
            </span>
          </span>
          <ShieldCheck className="size-3 text-cyan-ink" />
        </div>
        <div className="grid grid-cols-2 gap-2 p-2.5">
          <div className="border border-accent bg-surface p-2 shadow-[2px_2px_0_0_var(--theme-secondary)]">
            <Package className="size-3.5 text-accent-ink" />
            <div className="mt-1.5 h-1.5 w-12 bg-ink/70" />
            <div className="mt-1 h-1 w-8 bg-cyan" />
          </div>
          <div className="border border-line bg-inset p-2">
            <Layers className="size-3.5 text-cyan-ink" />
            <div className="mt-1.5 h-1.5 w-11 bg-ink/40" />
            <div className="mt-1 h-1 w-7 bg-line-hover" />
          </div>
          <div className="border border-line bg-inset p-2">
            <Palette className="size-3.5 text-ink-muted" />
            <div className="mt-1.5 h-1.5 w-10 bg-ink/35" />
          </div>
          <div className="border border-line bg-inset p-2">
            <Download className="size-3.5 text-accent-ink" />
            <div className="mt-1.5 h-1.5 w-12 bg-ink/35" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="w-full max-w-[232px] border border-line bg-surface"
    >
      <div className="flex items-center justify-between border-b border-line bg-elevated px-2.5 py-1.5">
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 bg-cyan" />
          <span className="size-1.5 bg-accent" />
          <span className="font-mono text-[9px] text-ink-muted">
            replay.astralparty.org
          </span>
        </span>
        <TrendingUp className="size-3 text-accent-ink" />
      </div>
      <div className="space-y-2.5 p-3">
        <div className="flex h-12 items-end gap-1.5 border-b border-line-subtle pb-2">
          <span className="h-4 flex-1 bg-cyan/45" />
          <span className="h-7 flex-1 bg-cyan/70" />
          <span className="h-5 flex-1 bg-accent/55" />
          <span className="h-9 flex-1 bg-cyan" />
          <span className="h-6 flex-1 bg-accent/75" />
          <span className="h-11 flex-1 bg-accent" />
          <span className="h-8 flex-1 bg-cyan/80" />
        </div>
        <div className="flex items-center gap-1.5">
          <AudioWaveform className="size-3.5 shrink-0 text-cyan-ink" />
          <div className="relative h-1.5 flex-1 bg-elevated">
            <div className="h-full w-3/5 bg-cyan" />
            <span className="absolute -top-0.5 left-[60%] h-2.5 w-1 bg-accent" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function LandingContent({
  locale,
  releases,
}: {
  locale: Locale;
  releases: EcosystemReleases;
}) {
  const copy = SITE_COPY[locale];
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const sync = () => setIsMobile(detectMobileDevice());
    sync();

    const mq = window.matchMedia("(pointer: coarse)");
    mq.addEventListener("change", sync);
    window.addEventListener("resize", sync);
    return () => {
      mq.removeEventListener("change", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  // Reorder Hero quick routes, Core projects, Ecosystem repos, and Quick Start on mobile
  const quickRoutes: QuickRouteItem[] = isMobile
    ? [
        copy.hero.androidQuickRoute,
        { ...copy.hero.quickRoutes[0], code: "02", accent: "cyan" },
        copy.hero.quickRoutes[2],
        copy.hero.quickRoutes[3],
      ]
    : copy.hero.quickRoutes;

  const coreProjects: CoreProjectItem[] = isMobile
    ? [copy.coreSection.androidProject, ...copy.coreSection.projects]
    : copy.coreSection.projects;

  const ecosystemRepos = isMobile
    ? copy.ecosystemSection.repos.filter((repo) => repo.id !== "android")
    : copy.ecosystemSection.repos;

  const quickStartSteps: QuickStartStep[] = isMobile
    ? [
        { ...copy.quickStartSection.steps[1], code: "01" },
        { ...copy.quickStartSection.steps[2], code: "02" },
        { ...copy.quickStartSection.steps[0], code: "03" },
        { ...copy.quickStartSection.steps[3], code: "04" },
      ]
    : copy.quickStartSection.steps;

  return (
    <>
      {/* Band 0: Hero (page background) */}
      <section className="bg-page">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <RevealBlock className="min-w-0 lg:col-span-7">
              <h1 className="text-4xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">
                {copy.hero.title}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
                {copy.hero.description}
              </p>

              {/* High-contrast primary CTA group (promotes Android on mobile devices) */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {isMobile ? (
                  <>
                    <a
                      href={releases.toysAndroid.releaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonClassName({
                        variant: "accent",
                        size: "lg",
                        className: "nb-btn-hero",
                      })}
                    >
                      <FaAndroid className="size-4" aria-hidden="true" />
                      <span>{copy.hero.mobilePrimaryCta}</span>
                      <span className="border-l border-white/30 pl-2 font-mono text-xs opacity-95 tabular-nums">
                        {releases.toysAndroid.displayVersion}
                      </span>
                    </a>

                    <a
                      href={releases.toysAndroid.cnbReleaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={copy.hero.cnbMobileAriaLabel}
                      className={buttonClassName({
                        variant: "cyan",
                        size: "lg",
                      })}
                    >
                      <Download
                        className="size-4 text-cyan-ink"
                        aria-hidden="true"
                      />
                      <span>{copy.hero.cnbCta}</span>
                    </a>
                  </>
                ) : (
                  <>
                    <a
                      href={releases.toysWindows.releaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonClassName({
                        variant: "accent",
                        size: "lg",
                        className: "nb-btn-hero",
                      })}
                    >
                      <FaWindows className="size-4" aria-hidden="true" />
                      <span>{copy.hero.primaryCta}</span>
                      <span className="border-l border-white/30 pl-2 font-mono text-xs opacity-95 tabular-nums">
                        {releases.toysWindows.displayVersion}
                      </span>
                    </a>

                    <a
                      href={releases.toysWindows.cnbReleaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={copy.hero.cnbDesktopAriaLabel}
                      className={buttonClassName({
                        variant: "cyan",
                        size: "lg",
                      })}
                    >
                      <Download
                        className="size-4 text-cyan-ink"
                        aria-hidden="true"
                      />
                      <span>{copy.hero.cnbCta}</span>
                    </a>
                  </>
                )}

                <a
                  href={LINKS.forgeMarket}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClassName({ variant: "ghost", size: "lg" })}
                >
                  <Store className="size-4 text-ink-muted" aria-hidden="true" />
                  <span>{copy.hero.tertiaryCta}</span>
                  <ArrowUpRight
                    className="size-3.5 text-ink-muted"
                    aria-hidden="true"
                  />
                </a>
              </div>

              {/* Desktop: WinGet copy bar; Mobile: compact Android requirement strip */}
              {isMobile ? (
                <div className="mt-4 inline-flex items-center gap-2 border border-line bg-surface px-3 py-1.5 text-xs text-ink-secondary">
                  <FaAndroid
                    className="size-3.5 shrink-0 text-cyan-ink"
                    aria-hidden="true"
                  />
                  <span>{copy.hero.mobileRequirementHint}</span>
                </div>
              ) : (
                <div className="mt-5 max-w-lg">
                  <CopyCommand
                    command="winget install Hiynet.AstralParty.Toys"
                    label="WINGET"
                    ariaLabel={copy.hero.copyAriaLabel}
                    copiedText={copy.hero.copiedText}
                    failedText={copy.hero.copyFailedText}
                  />
                </div>
              )}
            </RevealBlock>

            {/* Right 2x2 Quick Launch Panel */}
            <RevealBlock
              delay={0.04}
              className="grid min-w-0 gap-3 sm:grid-cols-2 lg:col-span-5"
            >
              {quickRoutes.map((item) => (
                <a
                  key={item.code}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="nb-card group flex min-w-0 flex-col justify-between p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <IconBox tone={item.accent} size="md">
                      {renderQuickRouteIcon(item.icon)}
                    </IconBox>
                    <span className="inline-flex size-7 items-center justify-center border border-transparent text-ink-muted transition-all duration-[120ms] group-hover:border-line group-hover:bg-elevated group-hover:text-[var(--theme-primary)]">
                      {item.external ? (
                        <ArrowUpRight
                          className="size-4 transition-transform duration-[120ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <ArrowRight
                          className="size-4 transition-transform duration-[120ms] group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h2 className="text-sm font-bold tracking-tight text-ink transition-colors duration-[120ms] group-hover:text-[var(--theme-primary)]">
                      {item.title}
                    </h2>
                    <p className="mt-1 truncate text-xs text-ink-secondary">
                      {item.desc}
                    </p>
                  </div>
                </a>
              ))}
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Band 1: Section 01 Core Projects */}
      <section
        id="core"
        className="scroll-mt-16 border-t border-line bg-surface"
      >
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <SectionHeading
            eyebrow={copy.coreSection.eyebrow}
            title={copy.coreSection.title}
            description={copy.coreSection.description}
          />

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {coreProjects.map((project, index) => {
              const isPrimaryAccent = index === 0;
              const release =
                project.id === "android"
                  ? releases.toysAndroid
                  : project.id === "toys"
                    ? releases.toysWindows
                    : releases.cesiumLoader;

              const projectIcon =
                project.id === "android" ? (
                  <FaAndroid className="size-5" aria-hidden="true" />
                ) : project.id === "toys" ? (
                  <FaWindows className="size-5" aria-hidden="true" />
                ) : (
                  <Cpu className="size-5" aria-hidden="true" />
                );

              return (
                <article
                  key={project.id}
                  className={`nb-card group flex min-w-0 flex-col justify-between ${
                    isPrimaryAccent ? "nb-card-top-magenta" : "nb-card-top-cyan"
                  }`}
                >
                  <div className="min-w-0 p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 flex-1 items-start gap-3.5">
                        <IconBox
                          tone={isPrimaryAccent ? "magenta" : "cyan"}
                          size="lg"
                        >
                          {projectIcon}
                        </IconBox>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg font-bold tracking-tight text-ink transition-colors duration-[120ms] group-hover:text-[var(--theme-primary)] sm:text-xl">
                              {project.name}
                            </h3>
                            <Badge
                              variant={isPrimaryAccent ? "accent" : "cyan"}
                              mono
                            >
                              {project.roleTag}
                            </Badge>
                          </div>
                          <p className="mt-1 text-sm text-ink-secondary">
                            {project.tagline}
                          </p>
                        </div>
                      </div>

                      <div className="hidden shrink-0 flex-col items-end font-mono text-[11px] tabular-nums sm:flex">
                        <span className="font-semibold text-cyan-ink">
                          {release.displayVersion}
                        </span>
                        <span className="text-[10px] text-ink-muted">
                          {release.publishedDate}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5 border-t border-line-subtle pt-4 text-xs sm:text-[13px]">
                      {project.highlights.map((item) => (
                        <li
                          key={item.keyword}
                          className="flex items-start gap-2.5"
                        >
                          <span className="mt-0.5 shrink-0">
                            {renderHighlightIcon(
                              item.icon,
                              isPrimaryAccent ? "magenta" : "cyan"
                            )}
                          </span>
                          <span className="min-w-0 flex-1 leading-snug text-ink-secondary">
                            <strong className="font-semibold text-ink">
                              {item.keyword}
                            </strong>
                            <span className="mx-1.5 text-ink-muted">—</span>
                            <span>{item.detail}</span>
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      {project.stackTags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-line-subtle bg-inset px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                        >
                          {tag}
                        </span>
                      ))}
                      <span className="ml-auto font-mono text-[10px] text-cyan-ink tabular-nums sm:hidden">
                        {release.displayVersion}
                      </span>
                    </div>
                  </div>

                  {/* Dedicated recessed Quick-Acquire Footer */}
                  <div className="min-w-0 space-y-3 border-t border-line bg-inset px-5 py-4 sm:px-6">
                    {project.command && project.commandLabel ? (
                      <CopyCommand
                        compact
                        command={project.command}
                        label={project.commandLabel}
                        ariaLabel={`${project.commandLabel}: ${project.command}`}
                        copiedText={copy.hero.copiedText}
                        failedText={copy.hero.copyFailedText}
                      />
                    ) : null}

                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={release.releaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonClassName({
                          variant: isPrimaryAccent ? "accent-outline" : "cyan",
                          size: "sm",
                        })}
                      >
                        <Download className="size-3.5" aria-hidden="true" />
                        <span>{project.primaryAction}</span>
                      </a>

                      <a
                        href={release.cnbReleaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${copy.coreSection.cnbAction} — ${project.name}`}
                        className={buttonClassName({
                          variant: isPrimaryAccent ? "cyan" : "outline",
                          size: "sm",
                        })}
                      >
                        <Zap
                          className="size-3.5 text-cyan-ink"
                          aria-hidden="true"
                        />
                        <span>{copy.coreSection.cnbAction}</span>
                      </a>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.secondaryAction} — ${project.name}`}
                        className={buttonClassName({
                          variant: "outline",
                          size: "sm",
                        })}
                      >
                        <FaGithub
                          className="size-3.5 text-ink-secondary"
                          aria-hidden="true"
                        />
                        <span>{project.secondaryAction}</span>
                      </a>

                      {project.docsUrl && project.docsAction ? (
                        <a
                          href={project.docsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={buttonClassName({
                            variant: "ghost",
                            size: "sm",
                          })}
                        >
                          <BookOpen
                            className="size-3.5 text-ink-muted"
                            aria-hidden="true"
                          />
                          <span>{project.docsAction}</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 2: Section 02 Ecosystem Directory */}
      <section
        id="ecosystem"
        className="scroll-mt-16 border-t border-line bg-page"
      >
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <SectionHeading
            eyebrow={copy.ecosystemSection.eyebrow}
            title={copy.ecosystemSection.title}
            description={copy.ecosystemSection.description}
          />

          <div className="mt-8 grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {ecosystemRepos.map((repo) => {
              const androidRelease =
                repo.releaseKey === "toysAndroid" ? releases.toysAndroid : null;
              const { tone, node } = renderRepoIcon(repo.icon);

              return (
                <article
                  key={repo.id}
                  className="nb-card-compact group flex min-w-0 flex-col justify-between p-4"
                >
                  <div>
                    <div className="flex items-start gap-3">
                      <IconBox tone={tone} size="md">
                        {node}
                      </IconBox>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="truncate text-sm font-bold tracking-tight text-ink transition-colors duration-[120ms] group-hover:text-[var(--theme-primary)]">
                            {repo.name}
                          </h3>
                          {androidRelease ? (
                            <span className="shrink-0 font-mono text-[11px] font-semibold text-cyan-ink tabular-nums">
                              {androidRelease.displayVersion}
                            </span>
                          ) : repo.badgeNote ? (
                            <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                              {repo.badgeNote}
                            </span>
                          ) : null}
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-1">
                          <span className="font-mono text-[10px] font-medium text-ink-secondary">
                            {repo.platform}
                          </span>
                          {repo.stackTags.map((tag) => (
                            <span
                              key={tag}
                              className="border border-line-subtle bg-inset px-1.5 py-px font-mono text-[10px] text-ink-muted"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                      {repo.tagline}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-line-subtle pt-3 text-xs">
                    <a
                      href={repo.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-[var(--theme-primary)]"
                    >
                      <FaGithub
                        className="size-3.5 text-ink-muted"
                        aria-hidden="true"
                      />
                      <span>{copy.ecosystemSection.viewRepo}</span>
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </a>

                    {androidRelease ? (
                      <div className="flex items-center gap-3">
                        <a
                          href={androidRelease.cnbReleaseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${copy.ecosystemSection.cnbDownload} — ${repo.name}`}
                          className="inline-flex min-h-6 items-center gap-1 font-mono text-[11px] font-medium text-cyan-ink transition-colors hover:text-[var(--theme-primary)]"
                        >
                          <Zap className="size-3" aria-hidden="true" />
                          <span>{copy.ecosystemSection.cnbDownload}</span>
                        </a>
                        <a
                          href={androidRelease.releaseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${copy.ecosystemSection.downloadLatest} — ${repo.name}`}
                          className="inline-flex min-h-6 items-center gap-1 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:text-[var(--theme-primary)]"
                        >
                          <Download className="size-3" aria-hidden="true" />
                          <span>{copy.ecosystemSection.downloadLatest}</span>
                        </a>
                      </div>
                    ) : repo.liveUrl && repo.liveLabel ? (
                      <a
                        href={repo.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-cyan-ink transition-colors hover:text-[var(--theme-primary)]"
                      >
                        <span>{repo.liveLabel}</span>
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 3: Section 03 Online Services */}
      <section
        id="services"
        className="scroll-mt-16 border-t border-line bg-surface"
      >
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <SectionHeading
            eyebrow={copy.servicesSection.eyebrow}
            title={copy.servicesSection.title}
            description={copy.servicesSection.description}
          />

          <div className="mt-8 grid gap-4">
            {copy.servicesSection.services.map((svc) => {
              const isForge = svc.id === "forge";
              return (
                <article
                  key={svc.code}
                  className="nb-card group grid min-w-0 overflow-hidden md:grid-cols-12"
                >
                  <div className="flex min-w-0 flex-col items-center justify-center border-b border-line bg-inset p-6 md:col-span-4 md:border-r md:border-b-0">
                    <ServicePreviewTile id={svc.id} />
                  </div>

                  <div className="flex min-w-0 flex-col justify-between gap-5 p-5 sm:p-6 md:col-span-8 md:flex-row md:items-center">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <IconBox tone={isForge ? "magenta" : "cyan"} size="sm">
                          {isForge ? (
                            <Store className="size-4" aria-hidden="true" />
                          ) : (
                            <Activity className="size-4" aria-hidden="true" />
                          )}
                        </IconBox>
                        <Badge variant="cyan" mono>
                          {svc.domain}
                        </Badge>
                        {svc.badges.map((tag) => (
                          <span
                            key={tag}
                            className="border border-line-subtle bg-inset px-2 py-0.5 text-[11px] font-medium text-ink-secondary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="mt-3.5 text-lg font-bold tracking-tight text-ink transition-colors duration-[120ms] group-hover:text-[var(--theme-primary)] sm:text-xl">
                        {svc.name}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {svc.tagline}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <a
                        href={svc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonClassName({
                          variant: isForge ? "accent-outline" : "cyan",
                          size: "md",
                        })}
                      >
                        <span>{svc.actionLabel}</span>
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 4: Section 04 Quick Start */}
      <section
        id="quickstart"
        className="scroll-mt-16 border-t border-line bg-page"
      >
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <SectionHeading
            eyebrow={copy.quickStartSection.eyebrow}
            title={copy.quickStartSection.title}
            description={copy.quickStartSection.description}
          />

          <div className="mt-8 grid divide-y divide-line border border-line bg-surface sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {quickStartSteps.map((step, idx) => {
              const { tone, node } = renderQuickStartIcon(step.icon);
              return (
                <div
                  key={step.title}
                  className={`flex min-w-0 flex-col justify-between p-5 transition-colors duration-150 hover:bg-inset sm:p-6 ${
                    idx === 1 ? "sm:border-l sm:border-line lg:border-l-0" : ""
                  } ${idx >= 2 ? "sm:border-t sm:border-line lg:border-t-0" : ""} ${
                    idx === 3 ? "sm:border-l sm:border-line lg:border-l-0" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-4xl font-light leading-none tracking-tighter text-line-hover tabular-nums">
                        {step.code}
                      </span>
                      <IconBox tone={tone} size="sm">
                        {node}
                      </IconBox>
                    </div>

                    <p className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-ink">
                      {step.role}
                    </p>

                    <h3 className="mt-1 text-base font-bold tracking-tight text-ink">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {step.detail}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 pt-2">
                    <a
                      href={step.actionHref}
                      target={step.external ? "_blank" : undefined}
                      rel={step.external ? "noopener noreferrer" : undefined}
                      className={buttonClassName({
                        variant: "outline",
                        size: "xs",
                      })}
                    >
                      <span>{step.actionLabel}</span>
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </a>
                    {step.cnbActionHref && step.cnbActionLabel ? (
                      <a
                        href={step.cnbActionHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${step.cnbActionLabel} — ${step.title}`}
                        className={buttonClassName({
                          variant: "cyan",
                          size: "xs",
                        })}
                      >
                        <span>{step.cnbActionLabel}</span>
                        <ArrowUpRight className="size-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
