"use client";
import Script from "next/script";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { FeaturedWorkShowcase } from "@/components/home/featured-work-showcase";
import { HomeSkillsMarquee } from "@/components/skills/home-skills-marquee";
import { Projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { DeliveryFramework } from "@/components/common/delivery-framework";
import { HackathonsShowcase } from "@/components/home/hackathons-showcase";
import { PhotoStack } from "@/components/home/photo-stack";
import { HomeProjectSystems } from "@/components/home/home-project-systems";
import { GitHubContributionTapestry } from "@/components/github/github-contribution-tapestry";
import { HeroConcept } from "@/components/home/hero-concept";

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

        <FeaturedWorkShowcase projects={Projects} />

        <HomeProjectSystems />

        <DeliveryFramework />

        <GitHubContributionTapestry />

        <HomeSkillsMarquee />

        {/* ── TIMELINE: HACKATHONS, EVENTS & CERTIFICATES ── */}

        <HackathonsShowcase />

        <PhotoStack />
      </div>
    </ClientPageWrapper>
  );
}
