import { Hero } from "@/components/sections/hero";
import { SelectedWork } from "@/components/sections/selected-work";
import { About } from "@/components/sections/about";
import { Process } from "@/components/sections/process";
import { Experience } from "@/components/sections/experience";
import { SkillsStrip } from "@/components/ui/skills-strip";

export default function Home() {
  return (
    <>
      <Hero />
      <SkillsStrip />
      <SelectedWork />
      <Process />
      <About />
      <Experience />
    </>
  );
}
