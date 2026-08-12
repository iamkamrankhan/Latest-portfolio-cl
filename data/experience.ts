// Placeholder timeline — swap company names/dates/descriptions for the real history.
export interface ExperienceEntry {
  period: string;
  role: string;
  company: string;
  description: string;
  color: string;
  current?: boolean;
  /** Real work-sample images for the timeline's two-up grid; falls back to the gradient placeholder when omitted. */
  images?: [string, string];
}

export const experience: ExperienceEntry[] = [
  {
    period: "2024 — 2026",
    role: "Product Designer",
    company: "Khelo Tech",
    description:
      "Led end-to-end product design for SaaS web and mobile platforms, creating scalable experiences, design systems, and digital products for national and international sports events.",
    color: "#FF7A00",
    current: false,
    images: [
      "/image/Experience_img/Khelo-tech/khelo-tech01.webp",
      "/image/Experience_img/Khelo-tech/khelo-tech02.webp",
    ],
  },
  {
    period: "2023 — 2024",
    role: "Product Designer",
    company: "Clibrain Inc",
    description:
      "Designed and enhanced AI-powered sales experiences, connecting lead generation, automated conversations, qualification, and sales workflows into a unified product ecosystem.",
    color: "#38BDF8",
    images: [
      "/image/Experience_img/Clibrain/Clibrain01.webp",
      "/image/Experience_img/Clibrain/Clibrain02.webp",
    ],
  },
  {
    period: "2023 — 2023",
    role: "UI/UX Designer",
    company: "Baliza India Pvt. Ltd",
    description:
      "Designed intuitive dashboards and web applications while improving usability, conversions, and engagement through UI testing and user-focused design decisions.",
    color: "#8B5CF6",
    images: [
      "/image/Experience_img/Baliza/Baliza01.webp",
      "/image/Experience_img/Baliza/Baliza02.webp",
    ],
  },
  {
    period: "2021 — 2023",
    role: "UI/UX Designer",
    company: "4 Way Technologies",
    description:
      "I worked with multiple clients across diverse project requirements, designing OTT apps, websites and TV applications, e-commerce platforms, CRM-based products, and various other digital experiences.",
    color: "#FB7185",
    images: [
      "/image/Experience_img/4way-tech/4 Way-Tech01.webp",
      "/image/Experience_img/4way-tech/4 Way-Tech02.webp",
    ],
  },
];
