"use client";

import { useState, useCallback } from "react";
import type { SiteContent, ProjectItem } from "@/lib/content";
import type { TrackId } from "@/lib/tracks";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { Preloader } from "./Preloader";
import { HeroSection } from "./HeroSection";
import { ShowreelSection } from "./ShowreelSection";
import { AboutSection } from "./AboutSection";
import { TracksSection } from "./TracksSection";
import { WorkSection } from "./WorkSection";
import { ProcessSection } from "./ProcessSection";
import { ToolsMarquee, TestimonialsSection } from "./ToolsMarquee";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { PlayheadNav } from "./PlayheadNav";

interface PortfolioShellProps {
  site: SiteContent;
  projects: ProjectItem[];
}

export function PortfolioShell({ site, projects }: PortfolioShellProps) {
  const [introDone, setIntroDone] = useState(false);
  const [activeTrack, setActiveTrack] = useState<TrackId>("dev");

  const handleDone = useCallback(() => setIntroDone(true), []);

  return (
    <SmoothScrollProvider>
      <Preloader onDone={handleDone} />
      <main className="relative min-h-screen bg-[#0A0A0B] text-[#F2EFE8]">
        <HeroSection
          name={site.name}
          city={site.city}
          activeTrack={activeTrack}
          onSelectTrack={setActiveTrack}
          ready={introDone}
        />
        <ShowreelSection showreelUrl={site.showreelUrl} />
        <AboutSection
          name={site.name}
          city={site.city}
          photo={site.aboutPhoto}
          statement={site.aboutStatement}
          bio={site.aboutBio}
        />
        <TracksSection />
        <WorkSection projects={projects} />
        <ProcessSection />
        <ToolsMarquee tools={site.tools} />
        <TestimonialsSection testimonials={site.testimonials} />
        <ContactSection
          email={site.email}
          whatsapp={site.whatsapp}
          city={site.city}
        />
      </main>
      <Footer
        name={site.name}
        city={site.city}
        email={site.email}
        socials={site.socials}
      />
      <PlayheadNav name={site.name} email={site.email} />
    </SmoothScrollProvider>
  );
}
