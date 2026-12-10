"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ChevronDown, Workflow } from "lucide-react";
import { rankedProjects } from "@/config/projects";
import { deriveFallbackCaseStudy, getCaseStudyData } from "@/config/case-study-data";

const Architecture = dynamic(() => import("@/components/projects/case-study/interactive-architecture"), {
  ssr: false,
  loading: () => <div className="grid min-h-[580px] place-items-center rounded-3xl border border-border bg-surface text-sm text-text-muted" role="status">Preparing the architecture…</div>,
});

const featuredIds = ["digital-heroes", "indiair-intelligence", "Mentora", "p2p-file-share"];
const shortNames: Record<string, string> = { "digital-heroes": "Digital Heroes", "indiair-intelligence": "India IR Intelligence", Mentora: "Mentora", "p2p-file-share": "P2P File Share" };
const featured = featuredIds.map((id) => rankedProjects.find((project) => project.id === id)).filter((project): project is (typeof rankedProjects)[number] => !!project);

export function HomeProjectSystems() {
  const [activeId, setActiveId] = useState(rankedProjects[0].id);
  const sectionRef = useRef<HTMLElement>(null);
  const visible = useInView(sectionRef, { once: true, margin: "240px 0px" });
  const project = rankedProjects.find((item) => item.id === activeId) || rankedProjects[0];
  const architecture = useMemo(() => (getCaseStudyData(project.id) || deriveFallbackCaseStudy(project)).architecture, [project]);

  return <section ref={sectionRef} id="how-projects-work" className="home-project-systems site-gutter border-t border-border py-16 sm:py-24" aria-labelledby="home-systems-heading">
    <div className="mx-auto max-w-[1400px]">
      <div className="mb-7 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <header className="max-w-2xl"><p className="mb-3 flex items-center gap-2 text-sm font-semibold text-accent"><Workflow className="h-4 w-4" aria-hidden="true" /> Inside the build</p><h2 id="home-systems-heading" className="text-4xl leading-[1.08] text-text sm:text-5xl">How my projects work<span className="text-accent">.</span></h2><p className="mt-4 max-w-xl text-base leading-relaxed text-text-muted">Pick a project. Follow the flow. Tap a technology to see the part it plays.</p></header>
        <div className="home-system-select">
          <label htmlFor="home-system-project">Explore all {rankedProjects.length} projects</label>
          <div className="relative">
            <select id="home-system-project" value={project.id} onChange={(event) => setActiveId(event.target.value)}>
              {rankedProjects.map((item) => <option key={item.id} value={item.id}>{item.companyName}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="home-system-projects" role="group" aria-label="Featured project architectures">{featured.map((item) => <button type="button" key={item.id} aria-pressed={item.id === project.id} onClick={() => setActiveId(item.id)}>{shortNames[item.id] || item.companyName}</button>)}</div>
      <div className="home-system-summary"><div><h3 aria-live="polite" className="text-xl text-text sm:text-2xl">{project.companyName}</h3><p className="mt-2 max-w-3xl text-sm leading-relaxed text-text-muted sm:text-base">{project.shortDescription}</p></div><Link className="simple-experience-link shrink-0 py-3 text-sm font-semibold" href={`/projects/${project.id}`}>Read case study</Link></div>
      {visible ? <Architecture key={project.id} nodes={architecture.nodes} edges={architecture.edges} embedded sectionId="home-project-architecture" /> : <div className="min-h-[580px] rounded-3xl border border-border bg-surface" aria-hidden="true" />}
    </div>
  </section>;
}
