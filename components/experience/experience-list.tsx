"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { type ExperienceInterface } from "@/config/experience";

const mobileSummaries: Record<string, string> = {
  panscience: "Built India IR Intelligence’s backend, hybrid search, and LLM gateway; developing cited legal retrieval for power and utilities.",
  houseofcouton: "Built backend APIs, automated data pipelines, and AI features for client products.",
  gncipl: "Built and deployed client-facing features with React, Node.js, and MongoDB.",
  geekroom: "Led technical workshops and built tools for the campus developer community.",
  ieee: "Organized hackathons, buildathons, and CTFs with the student branch.",
};

const formatDate = (date: Date | "Present") => typeof date === "string" ? date : new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(date);

function TimelineEntry({ experience, headingLevel }: { experience: ExperienceInterface; headingLevel: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const reached = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const highlights = experience.description.slice(0, 2);

  return <article ref={ref} className="simple-experience-entry experience-timeline-entry" data-reached={reached || reducedMotion}>
    <span className="experience-timeline-node" aria-hidden="true"><span /></span>
    <motion.div initial={false} animate={reducedMotion ? { opacity: 1, y: 0 } : { opacity: reached ? 1 : 0.65, y: reached ? 0 : 14 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
      <Heading className="simple-experience-company"><Link href={`/experience/${experience.id}`}>{experience.company}</Link></Heading>
      <div className="simple-experience-columns">
        <div className="simple-experience-summary">
          <p className="simple-experience-category">{experience.category === "Community" ? "Developer community & leadership" : "Software & product engineering"}</p>
          <p className="mt-3 text-text"><time dateTime={experience.startDate.toISOString().slice(0, 10)}>{formatDate(experience.startDate)}</time> — {experience.endDate === "Present" ? "Present" : <time dateTime={experience.endDate.toISOString().slice(0, 10)}>{formatDate(experience.endDate)}</time>}</p>
        </div>
        <dl className="simple-experience-facts">
          <div><dt>Position</dt><dd>{experience.position}</dd></div>
          <div><dt>Location</dt><dd>{experience.location}</dd></div>
          <div className="simple-experience-secondary"><dt>Focus</dt><dd>{experience.category || "Engineering"}</dd></div>
          {experience.companyUrl && <div className="simple-experience-secondary"><dt>Website</dt><dd><a href={experience.companyUrl} target="_blank" rel="noreferrer" className="simple-experience-link">{new URL(experience.companyUrl).hostname.replace(/^www\./, "")}</a></dd></div>}
        </dl>
        <div className="simple-experience-description">
          <ul className="simple-experience-desktop-copy experience-highlights">{highlights.map((paragraph) => <li key={paragraph}>{paragraph}</li>)}</ul>
          <p className="simple-experience-mobile-copy">{mobileSummaries[experience.id] || experience.description[0]}</p>
          <details className="experience-mobile-highlights"><summary>Role highlights</summary><ul className="experience-highlights mt-4">{highlights.map((paragraph) => <li key={paragraph}>{paragraph}</li>)}</ul></details>
          <Link href={`/experience/${experience.id}`} className="simple-experience-link inline-block py-2 text-sm">View role details</Link>
        </div>
      </div>
    </motion.div>
  </article>;
}

export function ExperienceList({ experiences, headingLevel = 2 }: { experiences: ExperienceInterface[]; headingLevel?: 2 | 3 }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 30, restDelta: 0.001 });

  return <div ref={ref} className="simple-experience-list experience-timeline">
    <div className="experience-timeline-rail" aria-hidden="true"><motion.div className="experience-timeline-progress" style={{ scaleY: reducedMotion ? 1 : progress }} /></div>
    {experiences.map((experience) => <TimelineEntry key={experience.id} experience={experience} headingLevel={headingLevel} />)}
  </div>;
}
