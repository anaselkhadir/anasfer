export interface Service {
  id: string;
  title: string;
  blurb: string;
  specs: { label: string; value: string }[];
}

export const SERVICES: Service[] = [
  {
    id: "structures",
    title: "Metallic structures",
    blurb:
      "Portal frames, mezzanines and industrial halls, engineered from the first sketch to the last torque check.",
    specs: [
      { label: "Steel grades", value: "S235 / S275 / S355" },
      { label: "Typical spans", value: "up to 30 m clear" },
      { label: "Connections", value: "bolted, shop-welded" },
    ],
  },
  {
    id: "staircases",
    title: "Staircases",
    blurb:
      "Straight, helical and switchback stairs in raw, painted or galvanized steel, built to feel inevitable in the space.",
    specs: [
      { label: "Stringers", value: "10 to 12 mm plate" },
      { label: "Treads", value: "folded sheet or timber" },
      { label: "Finish", value: "lacquered or raw wax" },
    ],
  },
  {
    id: "gates",
    title: "Gates & railings",
    blurb:
      "Entrance gates, guardrails and balustrades, drawn to the architecture and protected for the coastal climate.",
    specs: [
      { label: "Protection", value: "hot-dip galvanized" },
      { label: "Operation", value: "manual or motorized" },
      { label: "Finish", value: "thermo-lacquered" },
    ],
  },
  {
    id: "pergolas",
    title: "Pergolas & canopies",
    blurb:
      "Shade structures and carports with clean lines and hidden fixings, sized for wind and sun alike.",
    specs: [
      { label: "Roofing", value: "slats or polycarbonate" },
      { label: "Fixings", value: "concealed, stainless" },
      { label: "Drainage", value: "integrated in posts" },
    ],
  },
  {
    id: "roofing",
    title: "Roofing & cladding",
    blurb:
      "Metallic envelopes for industrial and commercial buildings: watertight, insulated and straight as a rule.",
    specs: [
      { label: "Systems", value: "sandwich panel, seam" },
      { label: "Insulation", value: "40 to 100 mm core" },
      { label: "Accessories", value: "flashings, skylights" },
    ],
  },
];
