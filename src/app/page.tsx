import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { Hero } from "@/components/sections/Hero";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import {
  GitHubStats,
  GitHubStatsSkeleton,
} from "@/components/sections/GitHubStats";
import { TechStack } from "@/components/sections/TechStack";
import { ExperienceEducation } from "@/components/sections/ExperienceEducation";
import { ContactSection } from "@/components/sections/ContactSection";
import { ScrollRail } from "@/components/motion/ScrollRail";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900 dark:bg-[#0A0A0A] dark:text-neutral-100">
      <Navbar />
      <ScrollRail />
      <main className="flex-1">
        <section id="about" className="scroll-mt-20">
          <HeroBanner />
          <Hero />
          <TechStack />
        </section>

        <section id="projects" className="scroll-mt-20">
          <ProjectsSection />
          <Suspense fallback={<GitHubStatsSkeleton />}>
            <GitHubStats />
          </Suspense>
        </section>

        <ExperienceEducation />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
