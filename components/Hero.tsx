import { useState, useEffect, useCallback } from "react";
import { motion } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionTag, Button } from "./ui";
import { heroContent, slides } from "../data/hero";

interface HeroProps {
  heroRef?: React.RefObject<HTMLDivElement | null>;
}

const AUTOPLAY_DELAY_MS = 6000;

export default function Hero({ heroRef }: HeroProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      duration: 38,
    },
    [
      Autoplay({
        delay: AUTOPLAY_DELAY_MS,
        stopOnInteraction: false,
        stopOnMouseEnter: false,
      }),
    ],
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi],
  );

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <section
      ref={heroRef}
      id="top"
      aria-roledescription="carousel"
      aria-label="AG Constructions featured highlights"
      className="relative min-h-180 lg:min-h-dvh flex items-center overflow-hidden bg-secondary text-white"
    >
      {/* Embla Carousel Viewport */}
      <div
        className="overflow-hidden w-full h-full cursor-grab active:cursor-grabbing"
        ref={emblaRef}
      >
        <div className="flex touch-pan-y">
          {slides.map((slide, index) => {
            const isActive = index === selectedIndex;
            const HeadingTag = index === 0 ? "h1" : "h2";

            return (
              <div
                key={index}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} of ${slides.length}`}
                className="flex-[0_0_100%] min-w-0 relative min-h-180 lg:min-h-dvh flex items-center pt-28 pb-32 sm:pt-32 sm:pb-36 select-none overflow-hidden"
              >
                {/* Background Image with subtle active zoom */}
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[6000ms] ease-out ${
                    isActive ? "scale-108" : "scale-100"
                  }`}
                />

                {/* Layered architectural gradient overlays for legible contrast */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-r from-secondary via-secondary/88 to-secondary/35 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-secondary/90 via-transparent to-secondary/50 pointer-events-none"
                />

                {/* Subtle blueprint grid & warm ambient accent */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[3rem_3rem] mask-[radial-gradient(ellipse_75%_65%_at_30%_50%,#000_40%,transparent_100%)] pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-primary/15 blur-3xl pointer-events-none"
                />

                {/* Main Content */}
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <div className="max-w-3xl">
                    {/* Eyebrow Tag */}
                    <motion.div
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0.3,
                        y: isActive ? 0 : 14,
                      }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <SectionTag
                        variant="badge"
                        className="mb-5 font-heading font-extrabold backdrop-blur-xs"
                      >
                        {slide.tag}
                      </SectionTag>
                    </motion.div>

                    {/* Headline */}
                    <motion.div
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0.3,
                        y: isActive ? 0 : 18,
                      }}
                      transition={{
                        duration: 0.55,
                        delay: 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <HeadingTag className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-black text-white tracking-tight leading-[1.08] mb-5 break-words">
                        {slide.title}
                        {slide.highlight && (
                          <>
                            <br />
                            <span className="text-primary">
                              {slide.highlight}
                            </span>
                          </>
                        )}
                      </HeadingTag>
                    </motion.div>

                    {/* Core Disciplines Strip */}
                    <motion.div
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0.3,
                        y: isActive ? 0 : 18,
                      }}
                      transition={{
                        duration: 0.55,
                        delay: 0.1,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="mb-6"
                    >
                      <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5 rounded-xl bg-white/8 border border-white/15 backdrop-blur-md">
                        {slide.disciplines.map((item, itemIdx) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-3 text-xs sm:text-sm font-heading font-bold tracking-wide text-slate-100"
                          >
                            <span>{item}</span>
                            {itemIdx < slide.disciplines.length - 1 && (
                              <span
                                aria-hidden="true"
                                className="text-primary font-black"
                              >
                                •
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </motion.div>

                    {/* Supporting Description (if provided) */}
                    {slide.description && (
                      <motion.p
                        initial={false}
                        animate={{
                          opacity: isActive ? 1 : 0.3,
                          y: isActive ? 0 : 18,
                        }}
                        transition={{
                          duration: 0.55,
                          delay: 0.14,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="text-base sm:text-lg lg:text-xl text-slate-200 leading-relaxed mb-8 max-w-2xl font-normal"
                      >
                        {slide.description}
                      </motion.p>
                    )}

                    {/* Action Buttons */}
                    <motion.div
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0.3,
                        y: isActive ? 0 : 18,
                      }}
                      transition={{
                        duration: 0.55,
                        delay: 0.18,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`flex flex-wrap items-center gap-4 ${
                        !slide.description ? "mt-8" : ""
                      }`}
                    >
                      <Button
                        to={heroContent.primaryCta.to}
                        variant="primary"
                        size="lg"
                      >
                        {heroContent.primaryCta.label}
                      </Button>

                      <Button
                        to={heroContent.secondaryCta.to}
                        variant="outline"
                        size="lg"
                      >
                        {heroContent.secondaryCta.label}
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Slider Navigation & Progress Bar */}
      <div className="absolute bottom-6 sm:bottom-8 inset-x-0 z-20 pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Slide Selector Tabs & Counter */}
          <div className="flex items-center gap-3 sm:gap-5 pointer-events-auto">
            <span className="font-heading font-black text-xs sm:text-sm tracking-widest text-white/80 tabular-nums">
              <span className="text-primary">
                0{selectedIndex + 1}
              </span>{" "}
              <span className="text-white/30">/</span> 0{slides.length}
            </span>

            <div className="flex items-center gap-2 sm:gap-3">
              {slides.map((slide, index) => {
                const isActive = index === selectedIndex;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => scrollTo(index)}
                    aria-label={`Go to slide ${index + 1}: ${slide.navLabel}`}
                    aria-current={isActive ? "true" : undefined}
                    className="group flex flex-col items-start gap-1.5 py-1 cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`hidden md:block text-[11px] font-heading font-bold uppercase tracking-wider transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-slate-400 group-hover:text-slate-200"
                      }`}
                    >
                      {slide.navLabel}
                    </span>
                    <div className="relative h-1.5 w-12 sm:w-20 md:w-28 rounded-full bg-white/20 overflow-hidden">
                      {isActive && (
                        <motion.div
                          key={`progress-${selectedIndex}`}
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{
                            duration: AUTOPLAY_DELAY_MS / 1000,
                            ease: "linear",
                          }}
                          className="h-full bg-primary rounded-full"
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prev / Next Controls */}
          <div className="flex items-center gap-2 pointer-events-auto">
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={scrollPrev}
              aria-label="Previous slide"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-primary text-white hover:text-secondary border border-white/15 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.2]" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={scrollNext}
              aria-label="Next slide"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-primary text-white hover:text-secondary border border-white/15 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.2]" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
