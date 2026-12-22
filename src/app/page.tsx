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
import { Capabilities } from "@/components/sections/Capabilities";
import { Education } from "@/components/sections/Education";
import { ScrollRail } from "@/components/motion/ScrollRail";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900 dark:bg-[#0A0A0A] dark:text-neutral-100">
      <Navbar />
      <ScrollRail />
      <main className="flex-1">
        <HeroBanner />
        <Hero />
        <ProjectsSection />
        <Suspense fallback={<GitHubStatsSkeleton />}>
          <GitHubStats />
        </Suspense>
        <Capabilities />
        <Education />
      </main>
      <Footer />
    </div>
  );
}
