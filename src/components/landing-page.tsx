import { LandingContent } from "@/components/landing-content";
import { buildWebsiteJsonLd, serializeJsonLd } from "@/lib/seo";
import type { Locale } from "@/lib/site-content";

export function LandingPage({ locale }: { locale: Locale }) {
  const jsonLd = buildWebsiteJsonLd(locale);

  return (
    <main className="w-full overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <LandingContent locale={locale} />
    </main>
  );
}
