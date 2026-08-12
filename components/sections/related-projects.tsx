"use client";

import Link from "next/link";
import { getRelatedProjects, type Project } from "@/data/projects";
import { useCursor } from "@/hooks/use-cursor";
import { MaskedReveal } from "@/components/ui/masked-reveal";
import { Reveal } from "@/components/ui/reveal";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { MagneticReveal } from "@/components/ui/morphing-cursor";
import { killAllScrollTriggers } from "@/lib/gsap-cleanup";

interface RelatedProjectCardProps {
  project: Project;
}

function RelatedProjectCard({ project }: RelatedProjectCardProps) {
  const { setVariant } = useCursor();

  return (
    <Link
      href={`/projects/${project.slug}`}
      onClick={killAllScrollTriggers}
      onMouseEnter={() => setVariant("hidden")}
      onMouseLeave={() => setVariant("default")}
      className="group block w-full"
    >
      <MaskedReveal className="rounded-3xl">
        <div className="relative overflow-hidden rounded-3xl transition-[transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035] group-hover:brightness-[1.08]">
          <PlaceholderImage
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            color={project.color}
            aspectRatio="4 / 3"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <MagneticReveal text="View Project" />
        </div>
      </MaskedReveal>

      <div className="mt-6 flex flex-col gap-2">
        <span className="text-caption uppercase tracking-caption text-fg-muted">{project.category}</span>
        <h3 className="font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-[1.1] text-fg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
          {project.title}
        </h3>
      </div>
    </Link>
  );
}

interface RelatedProjectsProps {
  /** Slug of the case study currently being viewed — excluded from the results. */
  currentSlug: string;
}

export function RelatedProjects({ currentSlug }: RelatedProjectsProps) {
  const related = getRelatedProjects(currentSlug);

  if (related.length === 0) return null;

  return (
    <section className="bg-[#050505] px-6 py-24 sm:px-10 md:px-12 md:py-32 lg:px-[90px]">
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-14 md:gap-16">
        <Reveal className="text-center">
          <h2 className="font-display text-display-md text-fg">Curious to see more?</h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-12">
          {related.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.1}>
              <RelatedProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
