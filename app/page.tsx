import { About } from "@/components/about";
import { Beyond } from "@/components/beyond";
import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { Hero } from "@/components/hero";
import { Project } from "@/components/project";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkillsMarquee } from "@/components/skills-marquee";
import { Toolkit } from "@/components/toolkit";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-paper"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <SkillsMarquee />
        <About />
        <Toolkit />
        <Project />
        <Education />
        <Beyond />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
