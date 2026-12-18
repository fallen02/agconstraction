import zpSchoolGarapadu from "@img/projects/01_Govt_Zilla_Parishad_School_Garapadu.jpg";
import tripodApartmentGuntur from "@img/projects/02_Tri_pod_Apartment_Guntur.jpeg";
import rainbowVijayawada from "@img/projects/03_Rainbow_Hospital_Vijayawada.jpg";
import rainbowChennai from "@img/projects/04_Rainbow_Hospital_Chennai_Guindy.jpeg";
import rainbowGuwahati from "@img/projects/05_Rainbow_Hospital_Guwahati.png";
import rvVillaGarapadu from "@img/projects/06_RV_Villa_Garapadu.jpg";
import invictaSchoolMacherla from "@img/projects/07_Invicta_International_School_Macherla.jpg";
import msSteelSamalkota1 from "@img/projects/08_MS_Structural_Steel_Samalkota_1.png";
import msSteelSamalkota2 from "@img/projects/09_MS_Structural_Steel_Samalkota_2.jpg";

export interface GalleryImage {
  id: number;
  src: string;
  thumb: string;
  title: string;
  category: string;
  caption: string;
}

export const gallerySectionContent = {
  tag: "Our Gallery",
  title: "Project Execution Gallery",
};

export const images: GalleryImage[] = [
  {
    id: 1,
    src: zpSchoolGarapadu,
    thumb: zpSchoolGarapadu,
    title: "Govt. Zilla Parishad School — Garapadu",
    category: "Education",
    caption:
      "Two-story educational building in Garapadu delivered with civil structural works, exterior finishing, and gated compound wall.",
  },
  {
    id: 2,
    src: tripodApartmentGuntur,
    thumb: tripodApartmentGuntur,
    title: "Tri-pod Apartment — Guntur",
    category: "Residential",
    caption:
      "Multi-story residential apartment in Guntur featuring RCC framing, architectural facade cladding, glass balconies, and interior fit-out.",
  },
  {
    id: 3,
    src: rainbowVijayawada,
    thumb: rainbowVijayawada,
    title: "Rainbow Children's Hospital — Vijayawada",
    category: "Healthcare",
    caption:
      "Interior fit-out and finishing execution for Rainbow Children's Hospital in Vijayawada with strict healthcare safety standards.",
  },
  {
    id: 4,
    src: rainbowChennai,
    thumb: rainbowChennai,
    title: "Rainbow Children's Hospital — Chennai (Guindy)",
    category: "Healthcare",
    caption:
      "Multi-floor hospital interior fit-out works at the Guindy unit in Chennai, executed with precision finishing and coordinated MEP.",
  },
  {
    id: 5,
    src: rainbowGuwahati,
    thumb: rainbowGuwahati,
    title: "Rainbow Children's Hospital — Guwahati",
    category: "Healthcare",
    caption:
      "Interior fit-out and finishing works for Rainbow Children's Hospital at the Guwahati unit, built for durability and smooth daily operations.",
  },
  {
    id: 6,
    src: rvVillaGarapadu,
    thumb: rvVillaGarapadu,
    title: "RV Villa (G + 1) — Garapadu",
    category: "Residential",
    caption:
      "Contemporary G + 1 residential villa in Garapadu covering complete civil structure, timber-accent elevation, and interior fit-out.",
  },
  {
    id: 7,
    src: invictaSchoolMacherla,
    thumb: invictaSchoolMacherla,
    title: "Invicta International School — Macherla",
    category: "Education",
    caption:
      "Academic campus development in Macherla with multi-block structural works, central amphitheater courtyard, and quality finishes.",
  },
  {
    id: 8,
    src: msSteelSamalkota1,
    thumb: msSteelSamalkota1,
    title: "MS Structural Steel Works — Samalkota (Bay I)",
    category: "Industrial",
    caption:
      "Heavy industrial MS structural steel fabrication and elevated walkway truss assembly executed at Samalkota.",
  },
  {
    id: 9,
    src: msSteelSamalkota2,
    thumb: msSteelSamalkota2,
    title: "MS Structural Steel Works — Samalkota (Bay II)",
    category: "Industrial",
    caption:
      "Multi-tier industrial steel superstructure erection and civil infrastructure works at the Samalkota site.",
  },
];
