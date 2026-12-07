import { HeroSection } from "@/components/HeroSection";
import { WorkSection } from "@/components/WorkSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { JourneySection } from "@/components/JourneySection";

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="focus:outline-none">
      <HeroSection />
      <WorkSection />
      <ExperienceSection />
      <JourneySection />
    </main>
  );
}
