import { ArrowUpRight, Heart, Mail } from "lucide-react";

import { LINKS, SITE_COPY, type Locale } from "@/lib/site-content";

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale].footer;

  return (
    <footer className="relative border-t border-line bg-surface">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 text-xs text-ink-muted sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="relative grid size-7 shrink-0 place-items-center border border-line-hover bg-surface p-0.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo.webp"
                  alt=""
                  width={24}
                  height={24}
                  className="size-6 object-contain [image-rendering:pixelated]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 size-1 bg-accent"
                />
              </span>
              <p className="font-semibold tracking-tight text-ink">
                {copy.brandName}
              </p>
            </div>
            <p className="font-mono text-[11px] text-ink-muted">
              © 2026 aspatoys.github.io
            </p>
          </div>

          <nav
            aria-label={copy.navLabel}
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5"
          >
            {copy.links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-cyan-ink"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-ink-secondary">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              {copy.contactEyebrow}
            </span>
            <a
              href={`mailto:${LINKS.email}`}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink transition-colors hover:text-cyan-ink"
            >
              <Mail className="size-3 text-cyan-ink" aria-hidden="true" />
              <span>{LINKS.email}</span>
            </a>
            <span aria-hidden="true" className="text-line-hover">
              /
            </span>
            <span className="inline-flex flex-wrap items-center gap-1.5 text-[11px]">
              <span>{copy.qqGroupsLabel}</span>
              <span className="font-mono font-medium text-ink">1071939984</span>
              <span aria-hidden="true" className="text-ink-muted">
                /
              </span>
              <a
                href={LINKS.qqGroup2Url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-mono text-ink underline decoration-line-hover underline-offset-4 transition-colors hover:text-cyan-ink hover:decoration-cyan-ink"
              >
                <span>1132381330</span>
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-ink-muted">
                /
              </span>
              <a
                href={LINKS.qqGroup1Url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-mono text-ink underline decoration-line-hover underline-offset-4 transition-colors hover:text-cyan-ink hover:decoration-cyan-ink"
              >
                <span>1078464597</span>
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
            </span>
            <span aria-hidden="true" className="text-line-hover">
              /
            </span>
            <a
              href={LINKS.qqChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] text-ink transition-colors hover:text-cyan-ink"
            >
              <span>{copy.qqChannelLabel}</span>
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
            <span aria-hidden="true" className="text-line-hover">
              /
            </span>
            <a
              href={LINKS.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] text-ink transition-colors hover:text-cyan-ink"
            >
              <span>Discord</span>
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          </div>

          <a
            href={LINKS.supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nb-btn nb-btn-primary-outline min-h-8 w-fit shrink-0 gap-1.5 px-3 py-1.5 text-[11px] font-medium"
          >
            <Heart className="size-3 text-accent" aria-hidden="true" />
            <span>{copy.supportLabel}</span>
            <ArrowUpRight
              className="size-3 text-ink-secondary"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="nb-panel px-4 py-3 leading-relaxed text-ink-secondary">
          <p>
            <span className="font-medium text-ink">{copy.disclaimerTitle}</span>
            {copy.disclaimerBody}
          </p>
        </div>
      </div>
    </footer>
  );
}
