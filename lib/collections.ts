import { IMG } from "./images";

export interface Collection {
  slug: string;
  title: string;
  tagline: string;
  cover: string;
  works: string[];
}

/*
 * Placeholder collection content. Swap the Unsplash covers for real
 * workshop photography and adjust the work types before going live.
 */
export const COLLECTIONS: Collection[] = [
  {
    slug: "industrial",
    title: "Industrial",
    tagline: "Buildings that work as hard as you do.",
    cover: IMG.warehouse,
    works: [
      "Steel buildings & hangars",
      "Portal frames",
      "Mezzanines & platforms",
      "Metallic roofing",
    ],
  },
  {
    slug: "architectural",
    title: "Architectural",
    tagline: "Steel with a sense of style.",
    cover: IMG.orangeArch,
    works: [
      "Staircases",
      "Gates & railings",
      "Pergolas & canopies",
      "Facade features",
    ],
  },
  {
    slug: "services",
    title: "Services",
    tagline: "In the workshop or on your site.",
    cover: IMG.welder,
    works: [
      "Custom fabrication",
      "Industrial welding",
      "Repairs & maintenance",
      "Site assembly",
    ],
  },
];
