import { LandingPage } from "@/components/landing-page";
import { getEcosystemReleases } from "@/lib/releases";

export default async function ZhHomePage() {
  const releases = await getEcosystemReleases();
  return <LandingPage locale="zh" releases={releases} />;
}
