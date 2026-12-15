import HomeHero from "@/components/HomeHero";
import HomePillars, { PILLAR_DEFAULTS } from "@/components/HomePillars";
import CovenantPreview from "@/components/CovenantPreview";
import ReachOut from "@/components/ReachOut";
import Footer from "@/components/Footer";
import { loadSheetKeyValues, withDefaults } from "@/lib/sheets";

// Homepage. The "What We Do" section text and photos come from the "home" tab of the sheet.
export default async function RootPage() {
  const pillars = withDefaults(PILLAR_DEFAULTS, await loadSheetKeyValues("home"));

  return (
    <>
      <HomeHero />
      <HomePillars content={pillars} />
      <CovenantPreview />
      <ReachOut />
      <Footer />
    </>
  );
}
