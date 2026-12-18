import {
  Blinds,
  Building2,
  CheckSquare,
  ClipboardList,
  Compass,
  Droplets,
  FileSearch,
  Frame,
  HardHat,
  Home,
  Layers,
  PaintBucket,
  Ruler,
  Shield,
  Tent,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import zpSchoolGarapadu from "@img/projects/01_Govt_Zilla_Parishad_School_Garapadu.jpg";
import tripodApartmentGuntur from "@img/projects/02_Tri_pod_Apartment_Guntur.jpeg";
import rainbowVijayawada from "@img/projects/03_Rainbow_Hospital_Vijayawada.jpg";
import rainbowChennai from "@img/projects/04_Rainbow_Hospital_Chennai_Guindy.jpeg";
import rainbowGuwahati from "@img/projects/05_Rainbow_Hospital_Guwahati.png";
import rvVillaGarapadu from "@img/projects/06_RV_Villa_Garapadu.jpg";
import invictaSchoolMacherla from "@img/projects/07_Invicta_International_School_Macherla.jpg";
import msSteelSamalkota1 from "@img/projects/08_MS_Structural_Steel_Samalkota_1.png";
import msSteelSamalkota2 from "@img/projects/09_MS_Structural_Steel_Samalkota_2.jpg";

export const servicesPageMeta = {
  title: "Services | Aakifah Grandeur Constructions (AG Constructions)",
  description:
    "Scope of work, execution capabilities, and client engagement process across civil, structural, interior fit-out, and MEP works.",
};

export const servicesPageHero = {
  title: "Our Services",
  breadcrumb: "Services",
  eyebrow: "04 | Scope of Work",
  subtitle:
    "Execution scope includes civil and structural works, interior finishing and fit-out works, and MEP services.",
  highlights: [
    "Defined work packages or multi-discipline execution",
    "Workmanship aligned with approved specifications",
    "25 Years of Experience",
  ],
  image: msSteelSamalkota1,
};

// Preserved for Home page ServicesSection
export const servicesSectionContent = {
  tag: "Our services",
  title: "Our construction services",
  subtitle:
    "We specialize in industrial, commercial and residential construction, from structure to interior finishes and MEP.",
  detailLinkLabel: "Details",
  cta: { label: "View all services", to: "/services" },
};

// Preserved for Home page ServicesSection
export const services = [
  {
    icon: Home,
    title: "Residential Construction",
    subtitle:
      "Homes, villas and apartments like RV Villa and Tri-pod Apartment, built with quality structure and complete interior fit-out.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: Building2,
    title: "Commercial Projects",
    subtitle:
      "Commercial and institutional buildings, from hospitals to schools, engineered for strong, lasting quality, safety and smooth day-to-day use.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: Layers,
    title: "Interior Fit-Out",
    subtitle:
      "Designing and building interior fit-outs, including false ceilings, painting, tiling and railing works, for hospitals, apartments and villas.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: Wrench,
    title: "MEP Services",
    subtitle:
      "Mechanical, electrical and plumbing works integrated with structure and interiors, so every system works together from day one.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80",
  },
];

export const servicesPageSectionContent = {
  tag: "04 | Scope of Work",
  title: "Our services",
  subtitle:
    "Services can be engaged for defined work packages or coordinated multi-discipline execution, subject to project scope and agreement.",
  cardCtaLabel: "Request a Proposal",
};

export interface DetailedServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
  serviceParam: string;
}

export const detailedServices: DetailedServiceItem[] = [
  {
    icon: Building2,
    title: "Civil & structural works",
    description:
      "Brickwork, plastering, structural execution and associated civil packages.",
    image: invictaSchoolMacherla,
    serviceParam: "Structural Works",
  },
  {
    icon: Layers,
    title: "Interior fit-out",
    description:
      "Design-and-build interior fit-out coordination and finishing works.",
    image: tripodApartmentGuntur,
    serviceParam: "Interior Design & Fit-Out",
  },
  {
    icon: Ruler,
    title: "MS Structural Steel works",
    description:
      "MS structural fabrication, installation, handrails and grills.",
    image: msSteelSamalkota1,
    serviceParam: "Structural Works",
  },
  {
    icon: Shield,
    title: "Specialized Handrailing work",
    description: "Specialized Wooden, Glass, SS and MS railing works.",
    image: rvVillaGarapadu,
    serviceParam: "Finishing Works",
  },
  {
    icon: Tent,
    title: "Tensile fabric",
    description: "Tensile Fabric works.",
    image: msSteelSamalkota2,
    serviceParam: "Structural Works",
  },
  {
    icon: Wrench,
    title: "MEP services",
    description:
      "Mechanical, electrical and plumbing services coordination/execution as per agreed scope.",
    image: zpSchoolGarapadu,
    serviceParam: "MEP Services",
  },
  {
    icon: Droplets,
    title: "Waterproofing",
    description: "Waterproofing works for specified building areas.",
    image: rainbowGuwahati,
    serviceParam: "Finishing Works",
  },
  {
    icon: Blinds,
    title: "Customized Printing & Window Roller Blinds",
    description:
      "Customized Printing Roller blinds as per customer requirement and Window Roller Blinds.",
    image: rainbowVijayawada,
    serviceParam: "Interior Design & Fit-Out",
  },
  {
    icon: Frame,
    title: "Customized Wall Graphic, Wall arts & Canvas Paintings",
    description:
      "High quality customized Wall graphics, Wall arts and Canvas paintings.",
    image: rainbowChennai,
    serviceParam: "Interior Design & Fit-Out",
  },
];

export const howWeWorkContent = {
  tag: "05 | How We Work",
  title: "Project execution capabilities",
  subtitle:
    "A coordinated approach helps align site execution with the client’s approved drawings, specifications and programme.",
  steps: [
    {
      step: "01",
      icon: FileSearch,
      title: "Scope review",
      description:
        "Understand drawings, BOQ, specifications, site conditions and interfaces.",
    },
    {
      step: "02",
      icon: Compass,
      title: "Planning",
      description:
        "Agree work sequence, resources, procurement needs and milestones.",
    },
    {
      step: "03",
      icon: HardHat,
      title: "Execution",
      description:
        "Coordinate manpower, materials, subcontractors and site activities.",
    },
    {
      step: "04",
      icon: CheckSquare,
      title: "Quality checks",
      description:
        "Review workmanship and completed activities against approved requirements.",
    },
    {
      step: "05",
      icon: ClipboardList,
      title: "Handover",
      description:
        "Close pending items, document completion and coordinate client handover.",
    },
  ],
};

export const clientEngagementContent = {
  tag: "15 | Client Engagement",
  title: "Working with AG Constructions",
  subtitle: "A clear start to every project",
  steps: [
    {
      step: "01",
      title: "Brief",
      description:
        "Share project location, drawings, scope and target completion date.",
    },
    {
      step: "02",
      title: "Assessment",
      description:
        "Review site conditions, quantities, interfaces and execution requirements.",
    },
    {
      step: "03",
      title: "Proposal",
      description:
        "Submit a defined scope, commercial offer, programme and key assumptions.",
    },
    {
      step: "04",
      title: "Mobilisation",
      description:
        "Proceed after approvals, contract finalisation and site readiness.",
    },
  ],
  footnote:
    "Project-specific scope, commercial terms, timelines and deliverables will be confirmed through the formal proposal / work order.",
};

export { PaintBucket };
