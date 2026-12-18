import type { Route } from "./+types/home";
import Hero from "../../components/Hero";
import AboutSection from "../../components/AboutSection";
import ServicesSection from "../../components/ServicesSection";
import WhyChooseUsSection from "../../components/WhyChooseUsSection";
import ProjectsSection from "../../components/ProjectsSection";
import CtaBanner from "../../components/CtaBanner";
import TestimonialsSection from "../../components/TestimonialsSection";
import FaqSection from "../../components/FaqSection";
import ContactSection from "../../components/ContactSection";
import { homeMeta } from "../../data/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: homeMeta.title },
    {
      name: "description",
      content: homeMeta.description,
    },
  ];
}

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <ProjectsSection />
      <CtaBanner />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
