export type SkillIcon =
  | "Boxes"
  | "Search"
  | "LayoutGrid"
  | "Palette"
  | "Component"
  | "Waypoints"
  | "Sparkles"
  | "Clapperboard"
  | "Accessibility"
  | "Code2";

export interface Skill {
  name: string;
  icon: SkillIcon;
}

export const skills: Skill[] = [
  { name: "Product Strategy", icon: "Boxes" },
  { name: "User Research", icon: "Search" },
  { name: "Wireframing", icon: "LayoutGrid" },
  { name: "UI Design", icon: "Palette" },
  { name: "Design Systems", icon: "Component" },
  { name: "Prototyping", icon: "Waypoints" },
  { name: "Interaction Design", icon: "Sparkles" },
  { name: "Motion Design", icon: "Clapperboard" },
  { name: "Accessibility", icon: "Accessibility" },
  { name: "Design-to-Code", icon: "Code2" },
];
