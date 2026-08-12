"use client";

import Link from "next/link";
import type { Project } from "@/data/projects";
import { useCursor } from "@/hooks/use-cursor";
import { MaskedReveal } from "@/components/ui/masked-reveal";
import { Reveal } from "@/components/ui/reveal";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { killAllScrollTriggers } from "@/lib/gsap-cleanup";

interface ProjectSceneProps {
  project: Project;
  index: number;
  onHoverChange: (hovering: boolean, project: Project) => void;
}

export function ProjectScene({ project, index, onHoverChange }: ProjectSceneProps) {
  const { setVariant } = useCursor();

  const handleEnter = () => {
    setVariant("hidden");
    onHoverChange(true, project);
  };

  const handleLeave = () => {
    setVariant("default");
    onHoverChange(false, project);
  };

  const content = (
    <>
      <div data-scene-image className="will-change-transform">
        <MaskedReveal className="rounded-3xl">
          <div className="overflow-hidden rounded-3xl transition-[transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035] group-hover:brightness-[1.08]">
            <PlaceholderImage
              src={project.coverImage.src}
              alt={project.coverImage.alt}
              color={project.color}
              aspectRatio="4 / 3"
            />
          </div>
        </MaskedReveal>
      </div>

      <Reveal delay={0.1} className="mt-5 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <span className="text-caption uppercase tracking-caption text-fg-muted">
            {String(index + 1).padStart(2, "0")} / {project.category}
          </span>
          <span className="text-caption uppercase tracking-caption text-fg-muted">{project.year}</span>
        </div>

        <h3 className="font-display text-[38px] leading-[1.1] text-fg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
          {project.title}
        </h3>

        <p className="max-w-md text-body-md text-fg-muted">{project.summary}</p>

        <div className="flex flex-wrap items-center gap-2 overflow-hidden">
          {project.tags.map((tag, tagIndex) => (
            <span
              key={tag}
              className="translate-y-3 rounded-full border border-ink-border px-3 py-1 text-caption uppercase tracking-caption text-fg-muted opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100"
              style={{ transitionDelay: `${tagIndex * 60}ms` }}
            >
              {tag}
            </span>
          ))}
          <span className="translate-y-3 text-caption uppercase tracking-caption text-fg-muted opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
            {project.role}
          </span>
        </div>
      </Reveal>
    </>
  );

  const className = "group block w-[66vw] shrink-0 will-change-transform sm:w-[50vw] md:w-[min(34vw,496px)]";

  if (project.caseStudyAvailable) {
    return (
      <Link
        href={`/projects/${project.slug}`}
        data-project-scene
        onClick={killAllScrollTriggers}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        className={className}
      >
        {content}
      </Link>
    );
  }

  return (
    <div data-project-scene onMouseEnter={handleEnter} onMouseLeave={handleLeave} className={className}>
      {content}
    </div>
  );
}
