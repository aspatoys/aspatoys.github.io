import type { Metadata } from "next";

import type { EcosystemReleases } from "@/lib/releases";
import { LINKS, SITE_COPY, type Locale } from "@/lib/site-content";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://aspatoys.github.io"
).replace(/\/+$/, "");

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const cleanPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${cleanPath}`;
}

export function localePath(locale: Locale): string {
  return locale === "en" ? "/en/" : "/";
}

export function buildLanguageAlternates(): Record<string, string> {
  return {
    "zh-Hans": toAbsoluteUrl("/"),
    en: toAbsoluteUrl("/en/"),
    "x-default": toAbsoluteUrl("/"),
  };
}

export const SEO_KEYWORDS: Record<Locale, string[]> = {
  zh: [
    "吉星派对",
    "吉星派对工具箱",
    "AstralParty Toys",
    "Astral Party Toys",
    "CesiumLoader",
    "吉星派对 mod",
    "吉星派对 mod加载器",
    "吉星派对模组",
    "星趴 mod",
    "星趴工具箱",
    "吉星派对回放",
    "吉星派对皮肤",
    "吉星派对卡面",
    "Astral Party Mod",
    "Astral Party Mod Loader",
  ],
  en: [
    "Astral Party",
    "Astral Party Toys",
    "AstralParty.Toys",
    "CesiumLoader",
    "Astral Party Mod",
    "Astral Party Mod Loader",
    "Astral Party Replay",
    "Astral Party Content Patcher",
    "Astral Party Android",
    "Astral Party iOS",
  ],
};

export function buildSiteMetadata(locale: Locale): Metadata {
  const copy = SITE_COPY[locale].meta;
  const canonicalUrl = toAbsoluteUrl(localePath(locale));
  const ogAlt =
    locale === "zh"
      ? "Astral Party Toys — 吉星派对开源工具箱与 CesiumLoader 生态"
      : "Astral Party Toys — Open-Source Toolkit & CesiumLoader Ecosystem";

  return {
    metadataBase: new URL(SITE_URL),
    title: copy.title,
    description: copy.description,
    keywords: SEO_KEYWORDS[locale],
    applicationName: "Astral Party Toys",
    authors: [{ name: "Astral Party Toys", url: LINKS.orgGitHub }],
    creator: "Astral Party Toys",
    publisher: "Astral Party Toys",
    alternates: {
      canonical: canonicalUrl,
      languages: buildLanguageAlternates(),
    },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: canonicalUrl,
      siteName: "Astral Party Toys",
      type: "website",
      locale: locale === "zh" ? "zh_CN" : "en_US",
      alternateLocale: locale === "zh" ? ["en_US"] : ["zh_CN"],
      images: [
        {
          url: toAbsoluteUrl("/opengraph-image.png"),
          width: 1200,
          height: 630,
          type: "image/png",
          alt: ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: [
        {
          url: toAbsoluteUrl("/opengraph-image.png"),
          alt: ogAlt,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildWebsiteJsonLd(
  locale: Locale,
  releases: EcosystemReleases
) {
  const copy = SITE_COPY[locale].meta;
  const homeUrl = toAbsoluteUrl(localePath(locale));
  const inLanguage = locale === "zh" ? "zh-Hans" : "en";

  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Astral Party Toys",
      alternateName: ["aspatoys", "吉星派对工具箱"],
      url: SITE_URL,
      logo: toAbsoluteUrl("/logo.webp"),
      sameAs: [
        LINKS.orgGitHub,
        LINKS.orgCnb,
        LINKS.forgeMarket,
        LINKS.replayWeb,
        LINKS.discordUrl,
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Astral Party Toys",
      alternateName: ["aspatoys", "吉星派对工具箱", "CesiumLoader"],
      url: homeUrl,
      inLanguage,
      description: copy.description,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#astralparty-toys`,
      name: "AstralParty.Toys",
      alternateName: ["吉星派对工具箱", "Astral Party Toys"],
      applicationCategory: "GameApplication",
      operatingSystem: "Windows 10, Windows 11, Android, iOS",
      softwareVersion: releases.toysWindows.displayVersion,
      datePublished: releases.toysWindows.publishedDate,
      url: LINKS.toysWindowsRepo,
      downloadUrl: releases.toysWindows.releaseUrl,
      license: "https://www.gnu.org/licenses/agpl-3.0.html",
      description: SITE_COPY[locale].coreSection.projects[0].tagline,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#cesiumloader`,
      name: "CesiumLoader",
      alternateName: ["吉星派对 Mod 加载器", "Astral Party Mod Loader"],
      applicationCategory: "GameApplication",
      applicationSubCategory: "ModLoader",
      operatingSystem: "Windows, Android, iOS",
      softwareVersion: releases.cesiumLoader.displayVersion,
      datePublished: releases.cesiumLoader.publishedDate,
      url: LINKS.cesiumRepo,
      downloadUrl: releases.cesiumLoader.releaseUrl,
      license: "https://www.gnu.org/licenses/agpl-3.0.html",
      description: SITE_COPY[locale].coreSection.projects[1].tagline,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
  ];
}
