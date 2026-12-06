import { Hero } from "@/components/sections/Hero";
import { Impact } from "@/components/sections/Impact";
import { Work } from "@/components/sections/Work";
import { HowIBuild } from "@/components/sections/HowIBuild";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { DagRail } from "@/components/rail/DagRail";

// Uma task por seção, na ordem da página.
const DAG_IDS = ["home", "impact", "work", "how-i-build", "experience", "contact"];
const DAG_LABELS = ["hero", "impact", "work", "how_i_build", "experience", "contact"];

export default function Home() {
  return (
    <>
      <DagRail ids={DAG_IDS} labels={DAG_LABELS} />
      <Hero />
      <Impact />
      <Work />
      <HowIBuild />
      <Experience />
      <Contact />
    </>
  );
}
