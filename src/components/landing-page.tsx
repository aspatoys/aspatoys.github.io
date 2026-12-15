import { LandingContent } from "@/components/landing-content";
import type { EcosystemReleases } from "@/lib/releases";
import { buildWebsiteJsonLd, serializeJsonLd } from "@/lib/seo";
import type { Locale } from "@/lib/site-content";

export function LandingPage({
  locale,
  releases,
}: {
  locale: Locale;
  releases: EcosystemReleases;
}) {
  const jsonLd = buildWebsiteJsonLd(locale, releases);

  return (
    <main className="w-full overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <LandingContent locale={locale} releases={releases} />
    </main>
  );
}
