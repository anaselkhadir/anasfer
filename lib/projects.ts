import { IMG } from "./images";

export interface Project {
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
  secondary: string;
  summary: string;
  timeline: { phase: string; note: string }[];
  materials: string[];
  dimensions: { label: string; value: string }[];
}

/*
 * Placeholder portfolio content. Replace titles, locations, figures and
 * imagery with real ANAS FER projects before going live.
 */
export const PROJECTS: Project[] = [
  {
    slug: "atlas-logistics-hub",
    title: "Atlas Logistics Hub",
    category: "Industrial steel building",
    location: "Casablanca",
    year: "2023",
    image: IMG.warehouse,
    secondary: IMG.siteAerial,
    summary:
      "A clear-span storage hall engineered for heavy racking loads, delivered from first drawing to final bolt by a single team.",
    timeline: [
      { phase: "Engineering", note: "Structural design and shop drawings" },
      { phase: "Fabrication", note: "Portal frames welded and primed in the workshop" },
      { phase: "Galvanizing", note: "Hot-dip protection for every exposed member" },
      { phase: "Assembly", note: "Erected on site with millimetric alignment" },
    ],
    materials: ["S275 structural steel", "Sandwich roof panels", "Hot-dip galvanized bolts"],
    dimensions: [
      { label: "Clear span", value: "24 m" },
      { label: "Ridge height", value: "9.5 m" },
      { label: "Floor area", value: "2 800 m²" },
    ],
  },
  {
    slug: "ain-sebaa-frame",
    title: "Ain Sebaa Frame",
    category: "Metallic structure",
    location: "Casablanca",
    year: "2022",
    image: IMG.steelFrame,
    secondary: IMG.welder,
    summary:
      "A multi-level steel skeleton raised in a live industrial zone, sequenced so production below never stopped.",
    timeline: [
      { phase: "Engineering", note: "Connection design for staged erection" },
      { phase: "Fabrication", note: "Beams and columns cut, drilled and coded" },
      { phase: "Assembly", note: "Night-shift crane lifts, zero downtime" },
      { phase: "Control", note: "Torque-checked connections, survey verified" },
    ],
    materials: ["S355 wide-flange profiles", "High-strength bolt assemblies", "Intumescent coating"],
    dimensions: [
      { label: "Levels", value: "4" },
      { label: "Steel tonnage", value: "180 t" },
      { label: "Grid", value: "8 × 8 m" },
    ],
  },
  {
    slug: "corniche-envelope",
    title: "Corniche Envelope",
    category: "Roofing & cladding",
    location: "Casablanca",
    year: "2024",
    image: IMG.facade,
    secondary: IMG.metalMacro,
    summary:
      "A folded metal skin for a seafront commercial building, panel joints aligned to the millimetre across every elevation.",
    timeline: [
      { phase: "Survey", note: "3D scan of the existing concrete shell" },
      { phase: "Fabrication", note: "Panels folded and lacquered to order" },
      { phase: "Assembly", note: "Rail-mounted installation, sealed seams" },
      { phase: "Handover", note: "Watertightness tested through storm season" },
    ],
    materials: ["Lacquered steel cassettes", "Aluminum substructure", "EPDM sealing"],
    dimensions: [
      { label: "Envelope", value: "3 400 m²" },
      { label: "Panel modules", value: "620" },
      { label: "Tolerance", value: "± 2 mm" },
    ],
  },
  {
    slug: "anfa-commission",
    title: "Anfa Commission",
    category: "Architectural metalwork",
    location: "Casablanca",
    year: "2025",
    image: IMG.orangeArch,
    secondary: IMG.drafting,
    summary:
      "Sculptural louvered steelwork for a private commission, where the architect's curves demanded workshop patience.",
    timeline: [
      { phase: "Design", note: "Parametric model agreed with the architect" },
      { phase: "Prototyping", note: "Full-scale mockup of one curved bay" },
      { phase: "Fabrication", note: "Rolled profiles, jig-welded ribs" },
      { phase: "Assembly", note: "Installed and tensioned on site" },
    ],
    materials: ["Rolled steel profiles", "Thermo-lacquered finish", "Stainless fixings"],
    dimensions: [
      { label: "Curved bays", value: "14" },
      { label: "Longest rib", value: "11.2 m" },
      { label: "Finish", value: "RAL 2001" },
    ],
  },
];
