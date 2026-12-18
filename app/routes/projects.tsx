import type { Route } from "./+types/projects";
import { useState } from "react";
import { ArrowUpRight, Layers, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SectionTag, Button } from "../../components/ui";
import PageHero from "../../components/PageHero";
import CtaBanner from "../../components/CtaBanner";
import ContactSection from "../../components/ContactSection";
import GallerySection from "../../components/gallerySection";
import {
  allProjects,
  projectsPageHero,
  projectsPageMeta,
  projectsPagePortfolioContent,
} from "../../data/projects";

export function meta({}: Route.MetaArgs) {
  return [
    { title: projectsPageMeta.title },
    {
      name: "description",
      content: projectsPageMeta.description,
    },
  ];
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const categories = projectsPagePortfolioContent.categories;

  const filteredProjects =
    filter === "All"
      ? allProjects
      : allProjects.filter(
          (p) => p.category.toLowerCase() === filter.toLowerCase(),
        );

  const getCategoryCount = (cat: string) =>
    cat === "All"
      ? allProjects.length
      : allProjects.filter(
          (p) => p.category.toLowerCase() === cat.toLowerCase(),
        ).length;

  return (
    <div className="w-full">
      <PageHero
        title={projectsPageHero.title}
        breadcrumb={projectsPageHero.breadcrumb}
        eyebrow={projectsPageHero.eyebrow}
        subtitle={projectsPageHero.subtitle}
        highlights={projectsPageHero.highlights}
        image={projectsPageHero.image}
      />

      <GallerySection />

      {/* Redesigned OUR PORTFOLIO Showcase */}
      <section className="relative py-20 lg:py-28 bg-slate-50/80 border-y border-slate-200/70 overflow-hidden">
        {/* Subtle blueprint grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B22_1px,transparent_1px),linear-gradient(to_bottom,#1E293B22_1px,transparent_1px)] bg-size-[2.5rem_2.5rem] mask-[radial-gradient(ellipse_75%_65%_at_50%_50%,#000_45%,transparent_100%)] opacity-35 pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Split Header + Animated Segmented Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-14">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl"
            >
              <SectionTag variant="pill">
                {projectsPagePortfolioContent.tag}
              </SectionTag>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-secondary tracking-tight leading-tight mb-4">
                {projectsPagePortfolioContent.title}
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {projectsPagePortfolioContent.subtitle}
              </p>
            </motion.div>

            {/* Segmented Filter Tabs with Live Counts */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-xs self-start lg:self-auto"
              role="tablist"
              aria-label="Filter portfolio projects by sector"
            >
              {categories.map((cat) => {
                const isActive = filter === cat;
                const count = getCategoryCount(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(cat)}
                    className={`relative px-3.5 py-2 rounded-xl text-xs font-heading font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                      isActive
                        ? "text-secondary"
                        : "text-slate-600 hover:text-secondary"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="portfolioPageFilterPill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-xl bg-primary shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                    <span
                      className={`relative z-10 text-[10px] font-black px-1.5 py-0.5 rounded-md tabular-nums ${
                        isActive
                          ? "bg-secondary/15 text-secondary"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </motion.div>
          </div>

          {/* 2-Column Architectural Portfolio Cards */}
          <motion.div
            layout
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => {
                const numberLabel = `0${index + 1}`;
                const consultUrl = `${projectsPagePortfolioContent.cardCta.to}?service=${encodeURIComponent(project.serviceParam)}`;

                return (
                  <motion.article
                    layout
                    key={project.name}
                    initial={{ opacity: 0, scale: 0.96, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 12 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -5 }}
                    className="group bg-white border border-slate-200/90 hover:border-primary/60 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col sm:flex-row"
                  >
                    {/* Left Image Panel */}
                    <div className="relative sm:w-5/12 min-h-60 sm:min-h-full overflow-hidden bg-secondary shrink-0">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                        loading="lazy"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-linear-to-t from-secondary/80 via-secondary/15 to-transparent pointer-events-none"
                      />

                      {/* Top-left Category Badge */}
                      <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-secondary/85 backdrop-blur-md border border-white/15 text-[10px] font-heading font-black uppercase tracking-wider text-primary">
                        {project.displayCategory}
                      </div>

                      {/* Bottom-left Location Pill */}
                      <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur-md text-[11px] font-heading font-bold text-secondary shadow-md">
                        <MapPin className="w-3.5 h-3.5 text-primary shrink-0 stroke-[2.4]" />
                        <span>{project.location}</span>
                      </div>
                    </div>

                    {/* Right Content Panel */}
                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-heading font-extrabold uppercase tracking-wider text-primary">
                            <Layers className="w-3.5 h-3.5 stroke-[2.3]" />
                            <span>{project.stats}</span>
                          </span>
                          <span className="text-xs font-heading font-black text-slate-300 tabular-nums">
                            {numberLabel}
                          </span>
                        </div>

                        <h3 className="text-xl font-heading font-extrabold text-secondary group-hover:text-primary transition-colors mb-2.5 leading-snug">
                          {project.name}
                        </h3>

                        <p className="text-slate-600 text-sm leading-relaxed mb-6">
                          {project.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                        <Button
                          to={consultUrl}
                          variant="primary"
                          size="sm"
                          icon={<ArrowUpRight className="w-4 h-4 stroke-[2.5]" />}
                        >
                          {projectsPagePortfolioContent.cardCta.label}
                        </Button>

                        <span className="h-1 w-6 rounded-full bg-slate-200 group-hover:w-12 group-hover:bg-primary transition-all duration-300 hidden sm:inline-block" />
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CtaBanner />

      <ContactSection />
    </div>
  );
}
