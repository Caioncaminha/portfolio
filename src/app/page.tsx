import { Hero } from "@/components/sections/Hero";
import { Impact } from "@/components/sections/Impact";
import { Work } from "@/components/sections/Work";
import { HowIBuild } from "@/components/sections/HowIBuild";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Impact />
      <Work />
      <HowIBuild />
      <Experience />
      <Contact />
    </>
  );
}
