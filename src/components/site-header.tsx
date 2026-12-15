"use client";

import { useEffect, useId, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, Menu } from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { LINKS, SITE_COPY, type Locale } from "@/lib/site-content";

export function SiteHeader({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale].header;
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (
      typeof HTMLElement !== "undefined" &&
      !Object.hasOwn(HTMLElement.prototype, "popover")
    ) {
      void import("@oddbird/popover-polyfill");
    }

    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let lastCollapsedWidth = 0;

    const updateLayout = (forceMeasure = false) => {
      const wasWide = header.classList.contains("is-wide");
      const currentWidth = header.clientWidth;

      if (!wasWide && !forceMeasure && currentWidth <= lastCollapsedWidth) {
        return;
      }

      let wasOpen = false;
      try {
        wasOpen = menu.matches(":popover-open");
      } catch {
        wasOpen = menu.classList.contains(":popover-open");
      }

      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");

      const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

      if (fitsInline) {
        header.classList.add("is-wide");
        menu.removeAttribute("popover");
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        lastCollapsedWidth = currentWidth;
        if (wasOpen && typeof menu.showPopover === "function") {
          try {
            menu.showPopover();
          } catch {
            // ignore if already open or polyfill pending
          }
        }
      }

      window.requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    updateLayout(true);

    const observer = new ResizeObserver(() => {
      updateLayout(false);
    });
    observer.observe(header);
    observer.observe(menu);

    return () => {
      observer.disconnect();
    };
  }, [locale]);

  const closePopoverIfNarrow = () => {
    const header = headerRef.current;
    const menu = menuRef.current;
    if (!header || !menu) return;
    if (!header.classList.contains("is-wide")) {
      try {
        if (typeof menu.hidePopover === "function") {
          menu.hidePopover();
        }
      } catch {
        // ignore
      }
    }
  };

  const homeHref = locale === "zh" ? "/" : "/en/";

  const menuButtonPopoverAttrs = {
    popovertarget: menuId,
    popovertargetaction: "toggle",
  } as Record<string, string>;

  const menuListPopoverAttrs = {
    popover: "auto",
  } as Record<string, string>;

  return (
    <header
      ref={headerRef}
      className="site-header sticky top-0 z-30 border-b border-line bg-page"
    >
      <div
        ref={innerRef}
        className="header-inner mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6"
      >
        <Link href={homeHref} className="group flex shrink-0 items-center gap-3">
          <span className="relative grid size-8 shrink-0 place-items-center border border-line-hover bg-surface p-0.5 transition-colors group-hover:border-line-strong">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.webp"
              alt=""
              width={28}
              height={28}
              className="size-7 object-contain [image-rendering:pixelated]"
            />
            <span
              aria-hidden="true"
              className="absolute right-0 bottom-0 size-1.5 bg-accent"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-ink">
              Astral Party Toys
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              {copy.brandSub}
            </span>
          </span>
        </Link>

        <nav className="site-nav flex items-center" aria-label={copy.navLabel}>
          <button
            type="button"
            className="menu-button nb-btn nb-btn-secondary h-8 gap-2 px-3 text-xs font-medium text-ink"
            aria-controls={menuId}
            {...menuButtonPopoverAttrs}
          >
            <Menu className="size-3.5 text-ink-muted" aria-hidden="true" />
            <span>{copy.menuLabel}</span>
          </button>

          <ul
            ref={menuRef}
            id={menuId}
            className="site-menu list-none"
            {...menuListPopoverAttrs}
          >
            <li>
              <a
                href="#core"
                onClick={closePopoverIfNarrow}
                className="block px-3 py-2 text-[13px] text-ink-secondary transition-colors hover:text-ink md:py-4"
              >
                {copy.navCore}
              </a>
            </li>
            <li>
              <a
                href="#ecosystem"
                onClick={closePopoverIfNarrow}
                className="block px-3 py-2 text-[13px] text-ink-secondary transition-colors hover:text-ink md:py-4"
              >
                {copy.navEcosystem}
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={closePopoverIfNarrow}
                className="block px-3 py-2 text-[13px] text-ink-secondary transition-colors hover:text-ink md:py-4"
              >
                {copy.navServices}
              </a>
            </li>
            <li>
              <a
                href="#quickstart"
                onClick={closePopoverIfNarrow}
                className="block px-3 py-2 text-[13px] text-ink-secondary transition-colors hover:text-ink md:py-4"
              >
                {copy.navQuickStart}
              </a>
            </li>
            <li>
              <a
                href={LINKS.forgeMarket}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closePopoverIfNarrow}
                className="inline-flex items-center gap-1 px-3 py-2 text-[13px] text-cyan-ink transition-colors hover:text-ink md:py-4"
              >
                <span>{copy.navForge}</span>
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={LINKS.orgGitHub}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closePopoverIfNarrow}
                className="inline-flex items-center gap-1 px-3 py-2 text-[13px] text-ink-secondary transition-colors hover:text-ink md:py-4"
              >
                <span>{copy.navGitHub}</span>
                <ArrowUpRight
                  className="size-3 text-ink-muted"
                  aria-hidden="true"
                />
              </a>
            </li>

            <li className="mt-1 flex items-center gap-2 border-t border-line pt-2.5 md:mt-0 md:ml-2 md:border-t-0 md:border-l md:pt-0 md:pl-3">
              <ThemeToggle locale={locale} />

              <div
                className="inline-flex items-center gap-1"
                role="group"
                aria-label={copy.langSwitchLabel}
              >
                <Globe
                  className="mr-0.5 size-3.5 text-ink-muted"
                  aria-hidden="true"
                />
                <Link
                  href="/"
                  hrefLang="zh-Hans"
                  lang="zh-Hans"
                  aria-current={locale === "zh" ? "page" : undefined}
                  data-active={locale === "zh" || undefined}
                  onClick={closePopoverIfNarrow}
                  className="nb-chip h-8 px-2.5 font-mono text-[11px]"
                >
                  简
                </Link>
                <Link
                  href="/en/"
                  hrefLang="en"
                  lang="en"
                  aria-current={locale === "en" ? "page" : undefined}
                  data-active={locale === "en" || undefined}
                  onClick={closePopoverIfNarrow}
                  className="nb-chip h-8 px-2.5 font-mono text-[11px]"
                >
                  EN
                </Link>
              </div>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
