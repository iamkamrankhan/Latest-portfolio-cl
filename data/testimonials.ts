// Placeholder testimonials — swap for real client/teammate quotes.
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Kamran has an rare ability to turn a vague idea into a product that feels obvious in hindsight. Every detail was considered.",
    name: "Sarah Bennett",
    role: "Founder & CEO",
    company: "Orbit Studio",
    initials: "SB",
  },
  {
    quote:
      "The design system he built didn't just look great — it made our whole engineering team ship faster with fewer inconsistencies.",
    name: "Daniel Osei",
    role: "Engineering Lead",
    company: "Nimbus Labs",
    initials: "DO",
  },
  {
    quote:
      "Working with Kamran felt like having a co-founder who happened to be a world-class designer. Thoughtful, fast, and precise.",
    name: "Maya Chen",
    role: "Product Manager",
    company: "Design System",
    initials: "MC",
  },
  {
    quote:
      "He pushed back on our assumptions in the best way — every challenge was backed by research and made the product better.",
    name: "James Whitfield",
    role: "Head of Product",
    company: "Zenith Digital",
    initials: "JW",
  },
];
