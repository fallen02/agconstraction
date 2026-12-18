import {
  Building2,
  Compass,
  Eye,
  GraduationCap,
  Layers,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import tripodApartmentGuntur from "@img/projects/02_Tri_pod_Apartment_Guntur.jpeg";
import rainbowGuwahati from "@img/projects/05_Rainbow_Hospital_Guwahati.png";
import rvVillaGarapadu from "@img/projects/06_RV_Villa_Garapadu.jpg";
import msSteelSamalkota1 from "@img/projects/08_MS_Structural_Steel_Samalkota_1.png";
import msSteelSamalkota2 from "@img/projects/09_MS_Structural_Steel_Samalkota_2.jpg";

export const aboutPageMeta = {
  title: "About Us | AG Constructions",
  description:
    "From foundations to finishing, we build industrial, commercial and residential spaces with quality first and safety always.",
};

export const aboutPageHero = {
  title: "About Us",
  breadcrumb: "About Us",
  eyebrow: "Aakifah Grandeur Constructions",
  subtitle:
    "Your construction and interior execution partner across India — delivering structural works, interior fit-outs, and MEP services on time.",
  highlights: [
    "Quality We Pursue",
    "Safety We Follow",
    "25 Years of Experience",
  ],
  image: tripodApartmentGuntur,
};

export const aboutSectionContent = {
  tag: "About AG Constructions",
  title: "Aakifah Grandeur",
  highlight: "Constructions",
  description:
    "Is the construction and interior execution partner for industrial, commercial and residential projects across India. We deliver industrial, commercial and residential construction, covering structural and interior finishes fit-out works along with MEP services, with high quality, timely execution and a reputation we protect.",
  image:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
  imageAlt: "AG Constructions engineering and execution team on site",
  secondaryImage:
    "https://images.unsplash.com/photo-1541888946425-d0fbb18615f8?auto=format&fit=crop&w=700&q=80",
  secondaryImageAlt: "Commercial and structural construction work in progress",
  scopeBadge: "Industrial • Commercial • Residential",
  experienceBadge: {
    value: "Pan-India",
    label: "Quality & Timely Execution",
  },
  checklist: ["Civil & Structural Works", "Interior Fit-Out", "MEP Services"],
  cta: { label: "Get Free Quote", to: "/contact" },
  phoneLabel: "Call Us For Enquiries",
  phone: "+91 96688 06789",
};

export const aboutHistoryContent = {
  tag: "Our history",
  title: "Built with care,",
  highlight: "Finished with pride",
  paragraphs: [
    "Led by Shaik Mowlana, a B.Tech Civil graduate with a PGP in Quantity Surveying from NICMAR, AG Constructions works closely with every client to understand their needs and deliver safe, high-quality buildings on time.",
    "Our clients include Casa Fortune Developers, Rainbow Children Hospitals, Govt. Zilla Parishad School at Garapadu, Tri-pod Apartment, Invicta International School and RV Villa — projects that reflect our commitment to quality and safety.",
  ],
  image: rvVillaGarapadu,
  imageAlt: "RV Villa G + 1 built by AG Constructions in Garapadu",
  secondaryImage: msSteelSamalkota2,
  secondaryImageAlt: "MS structural steel works executed at Samalkota",
  leaderBadge: {
    name: "Shaik Mowlana",
    credentials: "B.Tech Civil • PGP Quantity Surveying (NICMAR)",
    role: "Founder & Principal Lead",
  },
  clients: [
    "Casa Fortune Developers",
    "Rainbow Children Hospitals",
    "Invicta International School",
    "Govt. ZP School, Garapadu",
    "Tri-pod Apartment",
    "RV Villa",
  ],
  cta: { label: "Explore Our Services", to: "/services" },
};

export const pillarsSectionContent = {
  tag: "Our Foundation",
  title: "Mission, Vision & Values",
  subtitle:
    "Every structure and interior fit-out we deliver is guided by disciplined engineering, transparent execution, and site safety.",
};

export const pillars = [
  {
    icon: Compass,
    title: "Our Mission",
    description:
      "To understand our client needs and deliver high-quality buildings within time and budget, always with quality, innovation and safety in everything we build.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be the leading company in construction services, known for quality and innovation, supporting our staff and the communities in which we work.",
  },
  {
    icon: ShieldCheck,
    title: "Our Values",
    description:
      "Quality is what we pursue and safety is what we follow, with innovation and care for our staff and the communities we serve.",
  },
];

export const whatWeDoContent = {
  tag: "What We Do",
  title: "Strong structure, Refined interiors, Reliable MEP, Safe execution",
  subtitle:
    "From MS structural steel fabrication and brick work to plastering, tiling, painting, waterproofing, false ceilings, railing, grill and tensile fabric works, we cover the full scope of civil structural, interior finishing and MEP works.",
  specialties: [
    "MS Structural Steel Fabrication",
    "Brick Work & Civil Framing",
    "Plastering & Tiling",
    "Interior & Exterior Painting",
    "Waterproofing Systems",
    "False Ceilings & Partitions",
    "Hand Railings & Grills",
    "Tensile Fabric & MEP Works",
  ],
};

export const stats = [
  { value: 8, label: "Key Clients Served", prifix: "+" },
  { value: 4, label: "Ongoing Projects", prifix: "+" },
  { value: 3, label: "Rainbow Hospital Units", prifix: "+" },
  { value: 8, label: "Specialty Works Offered", prifix: "+" },
];

export const teamSectionContent = {
  tag: "Leadership & Execution",
  title: "The People Behind Every Build",
  subtitle:
    "Engineering leadership paired with specialized structural, interior finishing, and MEP execution teams.",
};

export const team = [
  {
    icon: GraduationCap,
    name: "Shaik Mowlana",
    role: "Founder & Principal Lead",
    credentials: "B.Tech Civil • PGP Quantity Surveying (NICMAR)",
    description:
      "Leads client planning, quantity surveying, quality governance, and timely execution across residential, commercial, and institutional builds.",
    image: tripodApartmentGuntur,
    imageAlt: "Tri-pod Apartment led by AG Constructions",
  },
  {
    icon: Building2,
    name: "Civil & Structural Team",
    role: "Structural Execution Division",
    credentials: "RCC • MS Steel • Approved-Drawing QC",
    description:
      "Dedicated site engineers and supervisors managing foundations, RCC framing, heavy MS structural steel fabrication, and stage-wise inspections.",
    image: msSteelSamalkota1,
    imageAlt: "MS structural steel execution at Samalkota",
  },
  {
    icon: Layers,
    name: "Interior Fit-Out & MEP Team",
    role: "Finishing & Systems Division",
    credentials: "Hospitals • Schools • Villas & Apartments",
    description:
      "Skilled finishing and MEP specialists executing false ceilings, tiling, painting, waterproofing, and integrated electrical & plumbing systems.",
    image: rainbowGuwahati,
    imageAlt: "Rainbow Children's Hospital interior fit-out unit",
  },
];

export { Wrench };
