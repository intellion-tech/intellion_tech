// Shared by the root CSS variables, SVG artwork and Three.js scenes.
export const horizon = {
  ocean: "#071528",
  royal: "#2962FF",
  sky: "#22D3EE",
  sunrise: "#FF8533",
  amber: "#FFB547",
  cloud: "#F8FAFC",
  ice: "#EAF3FF",
  slate: "#475569",
} as const;

export const horizonVariables = Object.fromEntries(
  Object.entries(horizon).map(([name, value]) => [`--${name}`, value]),
) as Record<`--${string}`, string>;
