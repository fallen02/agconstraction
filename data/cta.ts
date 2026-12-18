import { Building2, Factory, Home, Layers, type LucideIcon } from "lucide-react";

export interface CtaScopeTrack {
  id: string;
  label: string;
  icon: LucideIcon;
  headline: string;
  summary: string;
  deliverables: string[];
  serviceParam: string;
}

export const ctaBannerContent = {
  tag: "BUILD WITH CONFIDENCE",
  title: "Let's build something",
  highlight: "great together!",
  description:
    "Share your project with us. Partner with AG Constructions for structural, interior and MEP works delivered with quality and safety.",
  cta: { label: "Get a Free Quote", to: "/contact" },
  secondaryCta: {
    label: "+91 96688 06789",
    href: "tel:+919668806789",
  },
  blueprintLabel: "INTERACTIVE PROJECT PLANNER",
  tracks: [
    {
      id: "commercial",
      label: "Commercial",
      icon: Building2,
      headline: "Hospitals, Schools & Commercial Spaces",
      summary:
        "Engineered structural execution, interiors and integrated systems built for safety and daily durability.",
      deliverables: [
        "Civil & Structural Execution",
        "Hospital & Institutional Fit-Outs",
        "Integrated MEP Coordination",
      ],
      serviceParam: "Commercial Projects",
    },
    {
      id: "residential",
      label: "Residential",
      icon: Home,
      headline: "Homes, Villas & Apartments",
      summary:
        "From foundation framing to complete interior finishes for custom villas and residential communities.",
      deliverables: [
        "Turnkey RCC & Masonry Structure",
        "False Ceilings, Tiling & Painting",
        "Plumbing, Electrical & Waterproofing",
      ],
      serviceParam: "Finishing Works",
    },
    {
      id: "industrial",
      label: "Industrial",
      icon: Factory,
      headline: "Industrial & Structural Works",
      summary:
        "Heavy civil works, MS steel fabrication and tensile fabric solutions built to approved drawings.",
      deliverables: [
        "MS Structural Steel Fabrication",
        "Approved-Drawing Civil Execution",
        "Site Safety & Stage-Wise QC",
      ],
      serviceParam: "Structural Works",
    },
    {
      id: "interiors-mep",
      label: "Interiors & MEP",
      icon: Layers,
      headline: "Interior Fit-Out & MEP Services",
      summary:
        "Refined interior finishing synchronized seamlessly with mechanical, electrical and plumbing systems.",
      deliverables: [
        "Complete Interior Fit-Out Works",
        "Railing, Grill & Waterproofing",
        "End-to-End MEP Integration",
      ],
      serviceParam: "Interior Design & Fit-Out",
    },
  ] satisfies CtaScopeTrack[],
};
