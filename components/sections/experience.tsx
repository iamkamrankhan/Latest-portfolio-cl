import { experience } from "@/data/experience";
import { Timeline, type TimelineEntry } from "@/components/ui/timeline";
import { PlaceholderImage } from "@/components/ui/placeholder-image";

const timelineData: TimelineEntry[] = experience.map((entry) => ({
  title: entry.period,
  content: (
    <div>
      <p className="font-display text-xl text-fg md:text-2xl">{entry.role}</p>
      <p className="mt-1 text-caption uppercase tracking-caption text-fg-muted">
        {entry.company}
        {entry.current && <span className="ml-2 text-accent-400">· Current</span>}
      </p>
      <p className="mt-4 max-w-xl text-body-md text-fg-muted">{entry.description}</p>

      <div className="mt-6 grid max-w-xl grid-cols-2 gap-4">
        <PlaceholderImage
          alt={`${entry.role} at ${entry.company} — work sample 1`}
          color={entry.color}
          src={entry.images?.[0]}
          aspectRatio="4 / 3"
          className="rounded-xl"
        />
        <PlaceholderImage
          alt={`${entry.role} at ${entry.company} — work sample 2`}
          color={entry.color}
          src={entry.images?.[1]}
          aspectRatio="4 / 3"
          className="rounded-xl"
        />
      </div>
    </div>
  ),
}));

export function Experience() {
  return (
    <section id="experience" className="relative px-6 py-24 md:px-12 md:py-40" aria-labelledby="experience-heading">
      <Timeline
        data={timelineData}
        heading="Experience"
        description="A track record of shipping high-craft product design across freelance and in-house teams."
        headingId="experience-heading"
      />
    </section>
  );
}
