export const revalidate = 0;
import { 
  getHeroSection, getStats, getWhyChooseUs, 
  getProcessSteps, getMissionVision, getTechStack,
  getTestimonials, getSiteConfig
} from "@/lib/supabase/data";
import { AboutClient } from "./AboutClient";

export default async function AboutPage() {
  const [
    hero, stats, whyUs, process, missionVision, techStack, testimonials, config
  ] = await Promise.all([
    getHeroSection('about'),
    getStats(),
    getWhyChooseUs(),
    getProcessSteps(),
    getMissionVision(),
    getTechStack(),
    getTestimonials(),
    getSiteConfig()
  ]);

  return (
    <AboutClient
      hero={hero}
      stats={stats}
      whyUs={whyUs}
      process={process}
      missionVision={missionVision}
      techStack={techStack}
      testimonials={testimonials}
      config={config}
    />
  );
}
