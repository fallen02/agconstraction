import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SectionTag, StarRating } from "./ui";
import { testimonials, testimonialsSectionContent } from "../data/testimonials";

const AUTOPLAY_MS = 5500;

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const selectIndex = useCallback(
    (nextIndex: number) => {
      setDirection(nextIndex >= activeIndex ? 1 : -1);
      setActiveIndex((nextIndex + testimonials.length) % testimonials.length);
    },
    [activeIndex],
  );

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const active = testimonials[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section
      id="testimonials"
      className="relative py-20 lg:py-28 bg-secondary text-white overflow-hidden"
    >
      {/* Architectural Blueprint Texture & Ambient Glows */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[2.5rem_2.5rem] mask-[radial-gradient(ellipse_75%_65%_at_50%_50%,#000_40%,transparent_100%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-primary/12 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Bar with Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <SectionTag variant="badge">
              {testimonialsSectionContent.tag}
            </SectionTag>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight leading-tight mb-4">
              {testimonialsSectionContent.title}
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {testimonialsSectionContent.subtitle}
            </p>
          </motion.div>

          {/* Counter & Prev/Next Controls */}
          <div className="flex items-center gap-4 self-start lg:self-auto">
            <span className="font-heading font-black text-sm tracking-widest text-slate-400 tabular-nums">
              <span className="text-primary">0{activeIndex + 1}</span> / 0
              {testimonials.length}
            </span>
            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full bg-white/8 hover:bg-primary text-white hover:text-secondary border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.2]" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full bg-white/8 hover:bg-primary text-white hover:text-secondary border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.2]" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Interactive Dual-Panel Spotlight Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Featured Spotlight Card */}
          <div className="lg:col-span-7 relative rounded-3xl bg-secondary-light/60 backdrop-blur-md border border-white/12 p-7 sm:p-10 lg:p-12 flex flex-col justify-between overflow-hidden shadow-2xl min-h-[340px] sm:min-h-[380px]">
            {/* Watermark Quote Icon */}
            <Quote
              aria-hidden="true"
              className="absolute top-6 right-6 sm:top-8 sm:right-8 w-20 h-20 sm:w-28 sm:h-28 text-primary/10 pointer-events-none"
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active.company}
                custom={direction}
                initial={{ opacity: 0, y: direction > 0 ? 18 : -18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: direction > 0 ? -18 : 18 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 flex-1 flex flex-col justify-between"
              >
                <div>
                  {/* Meta Row: Sector Pill & Star Rating */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/35 text-primary text-xs font-heading font-extrabold uppercase tracking-wider">
                      <span>{active.sector}</span>
                      <span className="text-primary/50">•</span>
                      <span>{active.scope}</span>
                    </div>

                    <StarRating count={5} size="w-4 h-4" />
                  </div>

                  {/* Quote */}
                  <blockquote className="text-lg sm:text-xl lg:text-2xl text-white/95 font-medium leading-relaxed mb-8">
                    “{active.quote}”
                  </blockquote>
                </div>

                {/* Author Footer */}
                <div className="pt-6 border-t border-white/12 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary text-secondary flex items-center justify-center shadow-lg shrink-0">
                    <ActiveIcon className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-heading font-extrabold text-white leading-tight">
                      {active.company}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 font-medium mt-0.5">
                      {active.name}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Synced Autoplay Progress Bar */}
            <div className="absolute bottom-0 inset-x-0 h-1 bg-white/10">
              <motion.div
                key={`testimonial-progress-${activeIndex}`}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                className="h-full bg-primary"
              />
            </div>
          </div>

          {/* Right: Interactive Client Selector Rail */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {testimonials.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;

              return (
                <button
                  key={item.company}
                  type="button"
                  onClick={() => selectIndex(idx)}
                  aria-pressed={isSelected}
                  className={`group relative w-full text-left rounded-2xl px-4 py-3.5 border transition-all duration-300 cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? "bg-white/12 border-primary/60 shadow-lg"
                      : "bg-white/4 border-white/8 hover:bg-white/8 hover:border-white/20"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeTestimonialRail"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-primary"
                    />
                  )}

                  <div className="flex items-center gap-3.5 min-w-0 pl-1">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-primary text-secondary"
                          : "bg-white/8 text-primary group-hover:bg-white/14"
                      }`}
                    >
                      <Icon className="w-4.5 h-4.5 stroke-[2.2]" />
                    </div>

                    <div className="min-w-0">
                      <div
                        className={`text-sm font-heading font-extrabold truncate transition-colors ${
                          isSelected
                            ? "text-white"
                            : "text-slate-200 group-hover:text-white"
                        }`}
                      >
                        {item.company}
                      </div>
                      <div className="text-xs text-slate-400 truncate mt-0.5">
                        {item.scope}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`text-[11px] font-heading font-black tabular-nums shrink-0 ${
                      isSelected ? "text-primary" : "text-slate-500"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
