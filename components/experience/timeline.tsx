import { type ExperienceInterface } from "@/config/experience";
import { ExperienceList } from "./experience-list";

export default function Timeline({ experiences }: { experiences: ExperienceInterface[] }) {
  return <ExperienceList experiences={experiences} />;
}
