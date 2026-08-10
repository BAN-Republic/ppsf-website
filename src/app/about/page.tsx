import type { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { FoundingStory } from "@/components/about/founding-story";
import { ValuesGrid } from "@/components/about/values-grid";
import { MilestonesTimeline } from "@/components/about/milestones-timeline";
import { FoundersGrid } from "@/components/about/founders-grid";
import { CommitteeGrid } from "@/components/about/committee-grid";
import { PillaiBand } from "@/components/about/pillai-band";
import { MemoriesSlideshow } from "@/components/about/memories-slideshow";

export const metadata: Metadata = {
  title: "About — PPSF",
  description:
    "The why, what, who, how, and where of the Peter Pillai Memorial Scholarship Fund — a scholarship fund for Sri Lanka's brightest minds since 1979.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <FoundingStory />
      <ValuesGrid />
      <MilestonesTimeline />
      <FoundersGrid />
      <CommitteeGrid />
      <PillaiBand />
      <MemoriesSlideshow />
    </main>
  );
}
