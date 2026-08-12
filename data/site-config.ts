export const siteConfig = {
  name: "Kamran Khan",
  role: "Product Designer",
  tagline: "Designing digital products that people remember.",
  description:
    "Kamran Khan is a Product Designer / UI-UX Designer with 4+ years of experience crafting cinematic, high-craft digital products.",
  url: "https://kamrankhan.design",
  email: "kamrankhan.qumer@gmail.com",
  resumeUrl: "/Resume.pdf",
  social: {
    linkedin: "https://www.linkedin.com/in/imkamran/",
  },
  nav: [
    { label: "About", href: "/about", external: false },
    { label: "Projects", href: "#work", external: false },
    { label: "Resume", href: "/Resume.pdf", external: true },
  ],
} as const;
