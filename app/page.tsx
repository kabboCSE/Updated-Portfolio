import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TechStack } from "@/components/sections/TechStack";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { BentoProjects } from "@/components/sections/BentoProjects";
import { Footer } from "@/components/sections/Footer";
import { EducationCertifications } from "@/components/sections/EducationCertifications";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[#34d399]/25 selection:text-[#f4f3ef]">
      {/* Skip link for keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--accent)] focus:text-[#0a0b0d] focus:font-semibold"
      >
        Skip to content
      </a>

      {/* Subtle architectural background grid + top ambient vignette */}
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-editorial-grid opacity-70" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 45% at 50% -10%, rgba(52, 211, 153, 0.08), transparent 70%)",
          }}
        />
      </div>

      <Navbar />

      <main id="main-content" className="relative z-10 flex flex-col">
        <div id="home">
          <Hero />
        </div>
        <div id="stack">
          <TechStack />
        </div>
        <div id="work">
          <ExperienceTimeline />
        </div>
        <div id="projects">
          <BentoProjects />
        </div>
        <div id="education">
          <EducationCertifications />
        </div>
      </main>

      <div id="contact" className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
