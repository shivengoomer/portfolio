"use client";
import Script from "next/script";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import dynamic from "next/dynamic";
const GitHubScrollCityGraph = dynamic(
  () => import("@/components/github/github-scroll-city-graph").then((m) => m.GitHubScrollCityGraph),
  { ssr: false, loading: () => <div className="h-[640px] w-full rounded-3xl border border-border/80 bg-surface/70" /> }
);
import { FeaturedWorkShowcase } from "@/components/home/featured-work-showcase";
import { HomeSkillsMarquee } from "@/components/skills/home-skills-marquee";
import { Projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { DeliveryFramework } from "@/components/common/delivery-framework";
import { HackathonsShowcase } from "@/components/home/hackathons-showcase";
import { PhotoStack } from "@/components/home/photo-stack";
import { HeroConcept } from "@/components/home/hero-concept";

// ─── Scroll-reveal wrapper ────────────────────────────────────────────────────
function Reveal({
  children,
  delay = 0,
  className = "",
  y = 36,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-72px 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={
        inView
          ? {
              opacity: 1,
              y: 0,
              transition: {
                type: "spring",
                stiffness: 72,
                damping: 17,
                delay,
              },
            }
          : {}
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}


// ─── Main page ────────────────────────────────────────────────────────────────
export default function IndexPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.authorName,
    url: siteConfig.url,
    image: siteConfig.ogImage,
    jobTitle: "Full Stack Developer",
    sameAs: [
      siteConfig.links.github,
      siteConfig.links.leetcode,
      siteConfig.links.linkedin,
      siteConfig.links.twitter,
    ].filter(Boolean),
  };

  return (
    <ClientPageWrapper>
      <Script
        id="schema-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <div className="relative isolate">
        <HeroConcept />

        {/* ── SKILLS MARQUEE: TECH I WORK WITH ── */}
        <HomeSkillsMarquee />

        {/* ── CAREER / ENGINEERING HISTORY ── */}
        <DeliveryFramework />

        {/* ── GITHUB 2D TO 3D SCROLL CITY ── */}
        <section
            id="github-city"
            className="scroll-mt-20 site-gutter py-8 md:py-20"
            aria-labelledby="github-city-title"
          >
            <div className="mx-auto max-w-[1400px] space-y-4 sm:space-y-6">
              {/* Section heading */}
              <Reveal y={24} delay={0.05}>
                <div className="max-w-2xl space-y-2 sm:space-y-3">
                  <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.14em] text-text-muted sm:text-xs flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#39d353] opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#39d353]" />
                    </span>
                    Production Cadence · 3D Isometric Voxel City
                  </p>
                  <h2
                    id="github-city-title"
                    className="font-heading text-2xl font-bold tracking-tight text-text sm:text-4xl"
                  >
                    GitHub Contribution Metropolis
                  </h2>
                  <p className="text-sm leading-6 text-text-muted sm:text-base sm:leading-7">
                    Every commit is an architectural voxel building. Scroll down or drag to explore the skyline as daily engineering activity rises into an interactive 3D metropolis.
                  </p>
                </div>
              </Reveal>

              {/* Scroll-Driven 2D to 3D City Graph */}
              <Reveal y={32} delay={0.1}>
                <GitHubScrollCityGraph />
              </Reveal>
            </div>
          </section>

        {/* ── FEATURED PROJECTS SHOWCASE ── */}
        <FeaturedWorkShowcase projects={Projects} />

        {/* ── TIMELINE: HACKATHONS, EVENTS & CERTIFICATES ── */}
        <HackathonsShowcase />

        <PhotoStack />
      </div>
    </ClientPageWrapper>
  );
}
