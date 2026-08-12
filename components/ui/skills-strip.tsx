import { skills } from "@/data/skills";
import { Marquee } from "@/components/ui/marquee";

export function SkillsStrip() {
  return (
    <div className="relative w-full overflow-hidden bg-fg py-5">
      <Marquee duration={30}>
        <div className="flex shrink-0 items-center gap-10 pr-10">
          {skills.map((skill) => (
            <span
              key={skill.name}
              className="flex items-center gap-10 whitespace-nowrap font-display text-xl italic text-ink-950 sm:text-2xl"
            >
              {skill.name}
              <span aria-hidden className="text-accent-500">
                &#9679;
              </span>
            </span>
          ))}
        </div>
      </Marquee>
    </div>
  );
}
