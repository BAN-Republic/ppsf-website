import { HeroSlideshow } from "@/components/home/hero-slideshow";
import { HeroSection } from "@/components/home/hero-section";
import { ArchiveMarquee } from "@/components/home/archive-marquee";
import { ArticlesGrid } from "@/components/home/articles-grid";
import { LegacyBanner } from "@/components/home/legacy-banner";

export default function Home() {
  return (
    <main>
      <HeroSlideshow />
      <HeroSection />
      <ArchiveMarquee />
      <ArticlesGrid />
      <LegacyBanner />
    </main>
  );
}
