import Hero from "@/components/home/Hero";
import {
  StatsStrip, ExpertiseBento, ArchitectureSection, FeaturedProjects, JourneyTeaser, AITeaser,
} from "@/components/home/Sections";
import TechMarquee from "@/components/ui/TechMarquee";
import { marqueeTech } from "@/lib/data";

export default function HomePage() {
  const half = Math.ceil(marqueeTech.length / 2);
  return (
    <>
      <Hero />
      <section aria-label="Tech stack" className="space-y-2 py-6">
        <TechMarquee items={marqueeTech.slice(0, half)} />
        <TechMarquee items={marqueeTech.slice(half)} reverse />
      </section>
      <StatsStrip />
      <ExpertiseBento />
      <ArchitectureSection />
      <FeaturedProjects />
      <JourneyTeaser />
      <AITeaser />
    </>
  );
}
