import Link from "next/link";
import { type ExperienceInterface } from "@/config/experience";

const mobileSummaries: Record<string, string> = {
  panscience: "Building AI legal research tools and contributing to PSI-Quant’s trading platform.",
  houseofcouton: "Built backend APIs, automated data pipelines, and AI features for client products.",
  gncipl: "Built and deployed client-facing features with React, Node.js, and MongoDB.",
  geekroom: "Led technical workshops and built tools for the campus developer community.",
  ieee: "Organized hackathons, buildathons, and CTFs with the student branch.",
};

const formatDate = (date: Date | "Present") => typeof date === "string" ? date : new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(date);

export function ExperienceList({ experiences, headingLevel = 2 }: { experiences: ExperienceInterface[]; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return <div className="simple-experience-list">
    {experiences.map((experience) => <article key={experience.id} className="simple-experience-entry">
      <Heading className="simple-experience-company"><Link href={`/experience/${experience.id}`}>{experience.company}</Link></Heading>
      <div className="simple-experience-columns">
        <div className="simple-experience-summary">
          <p className="simple-experience-category">{experience.category === "Community" ? "Developer community & leadership" : "Software & product engineering"}</p>
          <p className="mt-3 text-text">{formatDate(experience.startDate)} — {formatDate(experience.endDate)}</p>
        </div>
        <dl className="simple-experience-facts">
          <div><dt>Position</dt><dd>{experience.position}</dd></div>
          <div><dt>Location</dt><dd>{experience.location}</dd></div>
          <div className="simple-experience-secondary"><dt>Focus</dt><dd>{experience.category || "Engineering"}</dd></div>
          {experience.companyUrl && <div className="simple-experience-secondary"><dt>Website</dt><dd><a href={experience.companyUrl} target="_blank" rel="noreferrer" className="simple-experience-link">{new URL(experience.companyUrl).hostname.replace(/^www\./, "")}</a></dd></div>}
        </dl>
        <div className="simple-experience-description">
          <div className="simple-experience-desktop-copy">{experience.description.slice(0, 2).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <p className="simple-experience-mobile-copy">{mobileSummaries[experience.id] || experience.description[0]}</p>
          <Link href={`/experience/${experience.id}`} className="simple-experience-link inline-block py-2 text-sm">View role details</Link>
        </div>
      </div>
    </article>)}
  </div>;
}
