/**
 * Single source of truth for project data — consumed by the landing page's
 * Selected Work section today, and (in a future iteration) by
 * `app/projects/[slug]/page.tsx` via `generateStaticParams()`.
 *
 * Adding a project requires editing ONLY this file:
 * 1. Append a new entry to `projects` below.
 * 2. Set `featured: true` to surface it on the landing page.
 * 3. Once a real case study exists, flip `caseStudyAvailable: true` and
 *    build `app/projects/<slug>/page.tsx` against a shared case-study
 *    template that calls `notFound()` when `caseStudyAvailable` is false.
 * The landing page never needs to change.
 */

export interface ProjectMedia {
  type: "image" | "video";
  src?: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  role: string;
  year: number;
  category: string;
  tags: string[];
  summary: string;
  problem?: string;
  approach?: string;
  outcome?: string;
  coverImage: ProjectMedia;
  gallery?: ProjectMedia[];
  color: string;
  featured: boolean;
  order: number;
  caseStudyAvailable: boolean;
  externalLink?: string;
}

export const projects: Project[] = [
  {
    slug: "khelo-tech",
    title: "Khelo Tech",
    client: "Khelo Tech",
    role: "Product Designer",
    year: 2025,
    category: "Sports & Fitness App",
    tags: ["Mobile App", "Design System", "0→1"],
    summary: "A grassroots sports-booking platform redesigned end-to-end for scale, from onboarding to live match tracking.",
    coverImage: { type: "image", src: "/image/Project-img/Project001.webp", alt: "Khelo Tech product cover" },
    color: "#FF7A00",
    featured: true,
    order: 1,
    caseStudyAvailable: true,
  },
  {
    slug: "inventory-management",
    title: "Inventory OS",
    client: "Internal Product",
    role: "Lead Product Designer",
    year: 2024,
    category: "SaaS Dashboard",
    tags: ["Web App", "Enterprise", "Data Viz"],
    summary: "A warehouse inventory system that turned a spreadsheet-driven workflow into a real-time operations dashboard.",
    coverImage: { type: "image", src: "/image/Project-img/Project002.webp", alt: "Inventory OS dashboard cover" },
    color: "#38BDF8",
    featured: true,
    order: 2,
    caseStudyAvailable: true,
  },
  {
    slug: "design-system",
    title: "Design System",
    client: "Personal Project",
    role: "Product Designer",
    year: 2024,
    category: "Design System",
    tags: ["Auto Layout", "Components", "Library"],
    summary: "A comprehensive design system built to establish consistency, scalability, and cohesive user experiences across products.",
    coverImage: { type: "image", src: "/image/Project-img/Project005.webp", alt: "Design System cover" },
    color: "#753FC9",
    featured: true,
    order: 3,
    caseStudyAvailable: true,
  },
  {
    slug: "aipscb-website",
    title: "AIPSCB Website",
    client: "All India Police Sports Control Board",
    role: "UI/UX Designer",
    year: 2025,
    category: "Sports Platform",
    tags: ["Website Redesign", "UX Audit", "Information Architecture"],
    summary:
      "A UX overhaul of the All India Police Sports Control Board's website, rebuilding its information architecture and navigation for clarity, discoverability, and scale.",
    coverImage: { type: "image", src: "/image/aipscb-website/hero/hero-image.png", alt: "AIPSCB website redesign cover" },
    color: "#FFA500",
    featured: true,
    order: 4,
    caseStudyAvailable: true,
  },
  {
    slug: "asian-aquatics-championship",
    title: "11th Asian Aquatics Championship",
    client: "Asian Aquatics Championship",
    role: "UI/UX Designer",
    year: 2025,
    category: "Sports Event Platform",
    tags: ["Website UI", "Sports Event", "User Flow", "PWA"],
    summary:
      "A digital platform for the 11th Asian Aquatics Championship, helping users follow ongoing events, live matches, results, and scores in real time.",
    coverImage: {
      type: "image",
      src: "/image/Project-img/Project003.webp",
      alt: "11th Asian Aquatics Championship platform cover",
    },
    color: "#06B6D4",
    featured: true,
    order: 5,
    caseStudyAvailable: false,
  },
];

export const featuredProjects = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.order - b.order);

const caseStudyProjects = projects
  .filter((project) => project.caseStudyAvailable)
  .sort((a, b) => a.order - b.order);

/**
 * Picks the next `count` case-study projects after `currentSlug`, wrapping
 * around to the start of the list so there are always up to `count` results
 * (fewer only if the catalog itself has fewer than `count + 1` case studies).
 * Adding a project to `projects` above — with `caseStudyAvailable: true` —
 * is automatically picked up here; no other code needs to change.
 */
export function getRelatedProjects(currentSlug: string, count = 2): Project[] {
  const currentIndex = caseStudyProjects.findIndex((project) => project.slug === currentSlug);
  if (currentIndex === -1 || caseStudyProjects.length <= 1) return [];

  const resultCount = Math.min(count, caseStudyProjects.length - 1);
  return Array.from({ length: resultCount }, (_, offset) => {
    const index = (currentIndex + offset + 1) % caseStudyProjects.length;
    return caseStudyProjects[index];
  });
}
