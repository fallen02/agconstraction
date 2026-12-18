import {
  Building2,
  GraduationCap,
  Home,
  Hospital,
  Landmark,
  type LucideIcon,
} from "lucide-react";
import userIcon from "@img/user-100.png";

export interface TestimonialItem {
  name: string;
  company: string;
  sector: string;
  scope: string;
  icon: LucideIcon;
  avatar: string;
  quote: string;
}

export const testimonialsSectionContent = {
  tag: "Testimonials",
  title: "What Our Clients Say About Us",
  subtitle:
    "Real projects for developers, hospitals, schools and homeowners who trust AG Constructions with their vision.",
};

export const testimonials: TestimonialItem[] = [
  {
    name: "Healthcare Client",
    company: "Rainbow Hospitals",
    sector: "Healthcare",
    scope: "Interior Fit-Out Works",
    icon: Hospital,
    avatar: userIcon,
    quote:
      "AG Constructions is carrying out interior fit-out works for Rainbow Children Hospitals at the Vijayawada, Visakhapatnam and Chennai units, with consistent quality, careful safety practices and skilled site execution, guided by our quality-first approach.",
  },
  {
    name: "Developer Client",
    company: "Casa Fortune",
    sector: "Developers",
    scope: "Structural, Interior & MEP",
    icon: Building2,
    avatar: userIcon,
    quote:
      "Casa Fortune Developers Private Limited is one of our key clients. AG Constructions supports developers with structural works, interior finishes and MEP services, delivered with a strong focus on quality, safety, time and budget.",
  },
  {
    name: "Education Client",
    company: "Govt. ZP School",
    sector: "Education",
    scope: "Institutional Works",
    icon: Landmark,
    avatar: userIcon,
    quote:
      "Govt. Zilla Parishad School, Garapadu is among the educational institutions we serve. Our teams work with quality and safety first, applying the same high standards we bring to every hospital, apartment and villa project.",
  },
  {
    name: "Apartment Project",
    company: "Tri-pod Apartment",
    sector: "Residential",
    scope: "Structure & Complete Fit-Out",
    icon: Building2,
    avatar: userIcon,
    quote:
      "AG Constructions is building Tri-pod Apartment in Guntur with structural works and a complete interior fit-out, focused on quality, safety and delivery within the agreed time and budget for the client, with great care.",
  },
  {
    name: "School Project",
    company: "Invicta School",
    sector: "Education",
    scope: "Campus Construction",
    icon: GraduationCap,
    avatar: userIcon,
    quote:
      "Invicta International School in Macherla is an ongoing project for AG Constructions. We are building a school campus with strong structure, safe site practices and quality finishes, backed by careful planning and skilled teams.",
  },
  {
    name: "Villa Project",
    company: "RV Villa",
    sector: "Residential",
    scope: "G + 1 Structure & Fit-Out",
    icon: Home,
    avatar: userIcon,
    quote:
      "RV Villa(G + 1) at Garapadu is another ongoing project. AG Constructions is handling the complete structure along with the interior fit-out, with careful attention to finishing and lasting quality for the client.",
  },
];
