import { LandingPage } from "@/components/landing-page";
import { getEcosystemReleases } from "@/lib/releases";

export default async function EnHomePage() {
  const releases = await getEcosystemReleases();
  return <LandingPage locale="en" releases={releases} />;
}
