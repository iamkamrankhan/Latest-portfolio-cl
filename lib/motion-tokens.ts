export const easePremium = [0.16, 1, 0.3, 1] as const;
export const easeInOutSmooth = [0.65, 0, 0.35, 1] as const;

export const duration = {
  fast: 0.3,
  base: 0.6,
  slow: 0.9,
  cinematic: 1.4,
} as const;

export const springPremium = {
  type: "spring" as const,
  stiffness: 260,
  damping: 28,
  mass: 0.9,
};

export const springMagnetic = {
  type: "spring" as const,
  stiffness: 150,
  damping: 15,
  mass: 0.15,
};
