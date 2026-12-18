import tripodApartmentGuntur from "@img/projects/02_Tri_pod_Apartment_Guntur.jpeg";
import rvVillaGarapadu from "@img/projects/06_RV_Villa_Garapadu.jpg";
import msSteelSamalkota1 from "@img/projects/08_MS_Structural_Steel_Samalkota_1.png";

export interface FaqItem {
  category: string;
  q: string;
  a: string;
}

export const faqSectionContent = {
  tag: "FAQ",
  title: "Got questions?",
  highlight: "We've got answers",
  subtitle:
    "Find quick answers to common questions about our construction process, permits, safety standards, and project timelines.",
  supportCard: {
    title: "Still have a specific question?",
    description:
      "Speak directly with our civil engineering and estimating team for clear project guidance.",
    ctaLabel: "Ask Our Team",
    ctaTo: "/contact",
    phone: "+91 96688 06789",
  },
  collageImages: [
    {
      src: rvVillaGarapadu,
      alt: "RV Villa G + 1 residential construction in Garapadu",
    },
    {
      src: tripodApartmentGuntur,
      alt: "Tri-pod Apartment residential project in Guntur",
    },
    {
      src: msSteelSamalkota1,
      alt: "MS structural steel fabrication at Samalkota",
    },
  ],
};

export const faqs: FaqItem[] = [
  {
    category: "Estimates",
    q: "Do you offer a free, no obligation quotation?",
    a: "Yes. Share your details and our team will carefully review the requirements and prepare a free, no-obligation quote.",
  },
  {
    category: "Execution",
    q: "How do you manage project timelines and budgets?",
    a: "We implement rigorous critical-path project management software, daily progress dashboards, transparent weekly cost reporting, and dedicated on-site superintendents who keep projects strictly on track.",
  },
  {
    category: "Compliance",
    q: "Do you handle city building permits and zoning approvals?",
    a: "Yes, our licensed engineering and legal team coordinates all regulatory filings, local municipality permits, environmental impact assessments, and structural safety inspections from day one.",
  },
  {
    category: "Safety & Quality",
    q: "What safety standards and structural warranty do you provide?",
    a: "Safety is our cornerstone. All our builds meet ISO safety standards and are backed by a comprehensive 10-year structural warranty alongside dedicated post-handover maintenance support.",
  },
];
