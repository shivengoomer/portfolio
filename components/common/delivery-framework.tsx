"use client";

import Link from "next/link";
import { useState } from "react";
import { experiences } from "@/config/experience";
import { ExperienceList } from "@/components/experience/experience-list";

export function DeliveryFramework() {
  const [showAll, setShowAll] = useState(false);
  return <section id="experience" className="site-gutter border-t border-border bg-bg py-16 sm:py-24" aria-labelledby="experience-heading">
    <div className="mx-auto max-w-[1400px]">
      <header className="mb-12 flex flex-col gap-5 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-sm text-text-muted">Experience</p><h2 id="experience-heading" className="mt-3 font-sans text-4xl font-bold leading-tight tracking-[-0.045em] text-text sm:text-5xl">Where I&apos;ve worked.</h2></div>
        <Link href="/experience" className="simple-experience-link w-fit py-2 text-sm">View all experience</Link>
      </header>
      <ExperienceList experiences={showAll ? experiences : experiences.slice(0, 3)} headingLevel={3} />
      {experiences.length > 3 && <button type="button" onClick={() => setShowAll((value) => !value)} aria-expanded={showAll} className="simple-experience-link mt-10 min-h-[44px] text-sm">{showAll ? "Show fewer roles" : `Show ${experiences.length - 3} more roles`}</button>}
    </div>
  </section>;
}
