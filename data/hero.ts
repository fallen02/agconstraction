export interface HeroSlide {
  image: string;
  imageAlt: string;
  tag: string;
  title: string;
  highlight?: string;
  disciplines: string[];
  description?: string;
  navLabel: string;
}

export const slides: HeroSlide[] = [
  {
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1920&q=80",
    imageAlt: "Modern architectural blueprints and structural construction site",
    tag: "Welcome to AG Constructions",
    title: "Best Construction Company",
    highlight: "in Guntur",
    disciplines: ["Civil", "Structural", "Interior Fit-out", "MEP"],
    description:
      "AG Constructions delivers industrial, commercial and residential projects — where quality structural works meet refined interior finishes.",
    navLabel: "Best in Guntur",
  },
  {
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80",
    imageAlt: "Completed high-rise commercial structure with glass facade",
    tag: "Welcome to AG Constructions",
    title: "Building with quality.",
    highlight: "Delivering with responsibility",
    disciplines: ["Civil", "Structural", "Interior Fit-out", "MEP"],
    navLabel: "Quality & Responsibility",
  },
];

export const heroContent = {
  primaryCta: { label: "View Our Projects", to: "/projects" },
  secondaryCta: { label: "Free Consultation", to: "/contact" },
};
