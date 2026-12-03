import { type Metadata } from "next";

import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import Timeline from "@/components/experience/timeline";
import { experiences } from "@/config/experience";
import { pagesConfig } from "@/config/pages";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `${pagesConfig.experience.metadata.title} | Professional Experience Timeline`,
  description: `${pagesConfig.experience.metadata.description} Explore my professional journey and career milestones in software development.`,
  alternates: { canonical: `${siteConfig.url}/experience` },
};

export default function ExperiencePage() {
  return <ClientPageWrapper><main className="retro-surface site-gutter relative min-h-screen overflow-hidden bg-bg pb-20 pt-28 sm:pt-32">
    <div className="relative mx-auto max-w-[1400px]">
      <header className="max-w-3xl pb-12 sm:pb-16"><p className="text-sm text-text-muted">Career / selected chapters</p><h1 className="mt-4 font-sans text-4xl font-bold leading-tight tracking-[-0.045em] text-text sm:text-5xl lg:text-6xl">Experience.</h1><p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">Engineering work shaped by hard problems, useful systems, and the people who use them.</p></header>
      <Timeline experiences={experiences} />
    </div>
  </main></ClientPageWrapper>;
}
