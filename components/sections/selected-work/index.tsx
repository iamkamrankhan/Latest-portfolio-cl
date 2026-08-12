"use client";

import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { featuredProjects, type Project } from "@/data/projects";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useIsomorphicLayoutEffect } from "@/hooks/use-isomorphic-layout-effect";
import { KineticText } from "@/components/ui/kinetic-text";
import { Reveal } from "@/components/ui/reveal";
import { ProjectScene } from "@/components/sections/selected-work/project-scene";
import { ProjectCursor } from "@/components/sections/selected-work/project-cursor";

gsap.registerPlugin(ScrollTrigger);

export function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState<Project | null>(null);

  useIsomorphicLayoutEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const track = trackRef.current;
        if (!track) return;

        const getDistance = () => {
          const trackLeft = track.getBoundingClientRect().left;
          return Math.max(track.scrollWidth - (window.innerWidth - trackLeft), 0);
        };

        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Every ScrollTrigger instance created here (including the nested
        // containerAnimation ones below) is tracked and killed explicitly on
        // cleanup — relying solely on gsap.context()'s auto-tracking for the
        // pinned trigger left its pin-spacer DOM restructuring unwound too
        // late relative to React's own unmount during client-side route
        // changes, which threw a "removeChild" error when navigating away.
        const triggers: ScrollTrigger[] = [];
        if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);

        // Subtle parallax drift on each project image as it crosses the
        // pinned viewport — the "background moves slower" layered-depth cue.
        const images = track.querySelectorAll<HTMLElement>("[data-scene-image]");
        images.forEach((image) => {
          const imageTween = gsap.fromTo(
            image,
            { xPercent: -4 },
            {
              xPercent: 4,
              ease: "none",
              scrollTrigger: {
                containerAnimation: tween,
                trigger: image,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
          if (imageTween.scrollTrigger) triggers.push(imageTween.scrollTrigger);
        });

        // Whichever card is centered in the viewport grows to draw the eye;
        // it eases back down as it drifts away from center in either direction.
        const scenes = track.querySelectorAll<HTMLElement>("[data-project-scene]");
        scenes.forEach((scene) => {
          const sceneTimeline = gsap
            .timeline({
              scrollTrigger: {
                containerAnimation: tween,
                trigger: scene,
                start: "center right",
                end: "center left",
                scrub: true,
              },
            })
            .fromTo(scene, { scale: 0.88 }, { scale: 1.14, ease: "power1.inOut", duration: 1 })
            .to(scene, { scale: 0.88, ease: "power1.inOut", duration: 1 });
          if (sceneTimeline.scrollTrigger) triggers.push(sceneTimeline.scrollTrigger);
        });

        return () => {
          triggers.forEach((st) => st.kill(true));
          tween.kill();
        };
      });
    }, sectionRef);

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill(true));
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="relative md:h-screen md:overflow-hidden md:motion-reduce:h-auto md:motion-reduce:overflow-visible"
    >
      <div className="flex flex-col px-6 py-24 md:h-full md:flex-row md:items-center md:px-0 md:py-0">
        <div
          ref={trackRef}
          className="flex flex-col gap-24 md:flex-row md:items-center md:gap-24 md:motion-reduce:flex-col md:motion-reduce:items-stretch md:motion-reduce:gap-24 md:motion-reduce:px-12 md:motion-reduce:py-24"
        >
          {/* Intro panel is the first track item — it scrolls away with everything else, it is not pinned/sticky */}
          <div className="shrink-0 md:w-[40vw] md:px-16 lg:px-20">
            <Reveal delay={0.05} className="flex items-center gap-2 text-caption uppercase tracking-caption text-fg-muted">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent-500" />
              Featured Projects
            </Reveal>

            <KineticText
              id="work-heading"
              as="h2"
              className="mt-6 text-[clamp(3rem,2rem+5.5vw,7rem)] font-display leading-[1.02] text-fg"
            >
              Selected Work
            </KineticText>

            <Reveal delay={0.2} className="mt-6 max-w-sm text-body-md text-fg-muted">
              A handful of products I&rsquo;ve shaped end-to-end — from early strategy to shipped, high-fidelity
              interfaces.
            </Reveal>

            <Reveal
              delay={0.35}
              className="mt-10 hidden items-center gap-2 text-caption uppercase tracking-caption text-fg-muted md:flex md:motion-reduce:hidden"
            >
              Scroll
              <ArrowRight className="h-3.5 w-3.5" />
            </Reveal>
          </div>

          {featuredProjects.map((project, index) => (
            <ProjectScene
              key={project.slug}
              project={project}
              index={index}
              onHoverChange={(hovering, p) => setHovered(hovering ? p : null)}
            />
          ))}
          <div aria-hidden className="hidden shrink-0 md:block md:w-24 md:motion-reduce:hidden" />
        </div>
      </div>

      <ProjectCursor
        active={hovered !== null}
        label={hovered?.caseStudyAvailable === false ? ["Coming", "Soon"] : ["View", "Project"]}
      />
    </section>
  );
}
