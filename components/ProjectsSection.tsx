import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Button, SectionTag } from "./ui";
import { projects, projectsSectionContent } from "../data/projects";

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");
  const categories = projectsSectionContent.categories;

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter(
          (p) => p.category.toLowerCase() === filter.toLowerCase(),
        );

  const getBentoSpanClass = (index: number, total: number) => {
    if (total === 1) return "lg:col-span-12 h-[360px] sm:h-[420px]";
    if (total === 2) return "lg:col-span-6 h-[340px] sm:h-[400px]";
    if (total === 3) {
      return index === 0
        ? "lg:col-span-12 h-[340px] sm:h-[400px]"
        : "lg:col-span-6 h-[320px] sm:h-[360px]";
    }
    // 6-item (or 4+ item) asymmetric architectural bento layout: 7/5, 5/7, 7/5...
    const pattern = [
      "lg:col-span-7 h-[340px] sm:h-[400px]",
      "lg:col-span-5 h-[340px] sm:h-[400px]",
      "lg:col-span-5 h-[320px] sm:h-[380px]",
      "lg:col-span-7 h-[320px] sm:h-[380px]",
      "lg:col-span-7 h-[320px] sm:h-[380px]",
      "lg:col-span-5 h-[320px] sm:h-[380px]",
    ];
    return pattern[index % pattern.length];
  };

  return (
    <section
      id="projects"
      className="relative py-20 lg:py-28 bg-slate-50/80 border-t border-slate-200/70 overflow-hidden"
    >
      {/* Subtle architectural blueprint grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B22_1px,transparent_1px),linear-gradient(to_bottom,#1E293B22_1px,transparent_1px)] bg-size-[2.5rem_2.5rem] mask-[radial-gradient(ellipse_75%_65%_at_50%_50%,#000_45%,transparent_100%)] opacity-35 pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Header: Editorial Intro + Sliding Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <SectionTag variant="pill">{projectsSectionContent.tag}</SectionTag>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-secondary tracking-tight leading-tight mb-4">
              {projectsSectionContent.title}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {projectsSectionContent.subtitle}
            </p>
          </motion.div>

          {/* Animated Category Filter Pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-xs self-start lg:self-auto"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => {
              const isActive = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(cat)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-heading font-bold transition-colors cursor-pointer ${
                    isActive
                      ? "text-secondary"
                      : "text-slate-600 hover:text-secondary"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="homeProjectsFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl bg-primary shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Asymmetric Bento Portfolio Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 mb-12 lg:mb-14"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.name}
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6 }}
                className={getBentoSpanClass(index, filteredProjects.length)}
              >
                <Link
                  to="/projects"
                  data-cursor-label="Explore"
                  className="group relative w-full h-full rounded-3xl overflow-hidden bg-secondary shadow-md hover:shadow-2xl border border-slate-200/20 flex flex-col justify-between p-6 sm:p-8 transition-shadow duration-300"
                >
                  {/* Background Image */}
                  <img
                    src={project.image}
                    alt={project.name}
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />

                  {/* Layered Scrim for High Readability */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-secondary via-secondary/65 to-secondary/20 opacity-90 group-hover:opacity-85 transition-opacity duration-300"
                  />

                  {/* Top Row: Category Badge & Location */}
                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-secondary/80 backdrop-blur-md border border-white/15 text-[11px] font-heading font-extrabold uppercase tracking-wider text-primary">
                      {project.displayCategory}
                    </span>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/12 backdrop-blur-md border border-white/15 text-[11px] font-heading font-semibold text-white">
                      <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>{project.location}</span>
                    </span>
                  </div>

                  {/* Bottom Content Area */}
                  <div className="relative z-10 flex items-end justify-between gap-4 pt-6">
                    <div className="max-w-lg">
                      <div className="text-xs font-heading font-bold text-primary/90 tracking-wide mb-1.5">
                        {project.stats}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-heading font-black text-white group-hover:text-primary transition-colors leading-snug mb-2">
                        {project.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed line-clamp-2">
                        {project.summary}
                      </p>
                    </div>

                    <div className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/20 group-hover:bg-primary group-hover:border-primary text-white group-hover:text-secondary flex items-center justify-center shrink-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-5 h-5 stroke-[2.3]" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <div className="flex justify-center">
          <Button to={projectsSectionContent.cta.to} variant="primary" size="lg">
            {projectsSectionContent.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
