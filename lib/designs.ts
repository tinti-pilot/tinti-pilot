export type DesignDefinition = {
  id: string;
  name: string;
  description: string;
  colors: [string, string, string];
  fontClass: string;
};

export const DESIGNS: DesignDefinition[] = [
  {
    id: "modern",
    name: "Modern Minimál",
    description: "Letisztult, sötét hero szekció, nagy tipográfia, sok fehér tér.",
    colors: ["#0f172a", "#6366f1", "#f8fafc"],
    fontClass: "font-sans",
  },
  {
    id: "vibrant",
    name: "Élénk Kreatív",
    description: "Színes gradiensek, lekerekített formák, játékos hangulat.",
    colors: ["#ec4899", "#f59e0b", "#8b5cf6"],
    fontClass: "font-sans",
  },
  {
    id: "corporate",
    name: "Klasszikus Céges",
    description: "Visszafogott, strukturált, bizalomgerjesztő megjelenés.",
    colors: ["#1e3a8a", "#ffffff", "#64748b"],
    fontClass: "font-sans",
  },
  {
    id: "elegant",
    name: "Elegáns Butik",
    description: "Krém és arany tónusok, szerif betűtípus, prémium hatás.",
    colors: ["#78350f", "#fef3c7", "#292524"],
    fontClass: "font-serif",
  },
];

export function getDesign(id: string): DesignDefinition {
  return DESIGNS.find((d) => d.id === id) ?? DESIGNS[0];
}
