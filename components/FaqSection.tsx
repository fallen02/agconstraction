import { useState } from "react";
import { ArrowUpRight, Minus, PhoneCall, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Button, SectionTag } from "./ui";
import { faqs, faqSectionContent } from "../data/faqs";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const telHref = `tel:${faqSectionContent.supportCard.phone.replace(/\s+/g, "")}`;

  return (
    <section
      id="faq"
      className="relative py-20 lg:py-28 bg-white overflow-hidden"
    >
      {/* Subtle architectural blueprint grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B14_1px,transparent_1px),linear-gradient(to_bottom,#1E293B14_1px,transparent_1px)] bg-size-[2.5rem_2.5rem] mask-[radial-gradient(ellipse_65%_60%_at_75%_50%,#000_40%,transparent_100%)] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Editorial Intro + Project Mosaic + Direct Help Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <SectionTag variant="pill">{faqSectionContent.tag}</SectionTag>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-secondary tracking-tight leading-[1.1] mb-4">
              {faqSectionContent.title}{" "}
              <span className="text-primary block sm:inline">
                {faqSectionContent.highlight}
              </span>
            </h2>

            <p className="text-slate-600 text-base leading-relaxed mb-7">
              {faqSectionContent.subtitle}
            </p>

            {/* Compact 3-Photo Architectural Mosaic with Locked Uniform Height */}
            <div className="grid grid-cols-12 gap-3 h-52 sm:h-56 mb-6">
              <div className="col-span-7 h-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm group">
                <img
                  src={faqSectionContent.collageImages[0].src}
                  alt={faqSectionContent.collageImages[0].alt}
                  className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="col-span-5 h-full grid grid-rows-2 gap-3 min-h-0">
                <div className="h-full min-h-0 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm group">
                  <img
                    src={faqSectionContent.collageImages[1].src}
                    alt={faqSectionContent.collageImages[1].alt}
                    className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="h-full min-h-0 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm group">
                  <img
                    src={faqSectionContent.collageImages[2].src}
                    alt={faqSectionContent.collageImages[2].alt}
                    className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Direct Support Callout Card */}
            <div className="rounded-2xl bg-secondary text-white p-6 shadow-xl border border-white/10">
              <h3 className="text-base sm:text-lg font-heading font-extrabold text-white mb-1.5">
                {faqSectionContent.supportCard.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                {faqSectionContent.supportCard.description}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  to={faqSectionContent.supportCard.ctaTo}
                  variant="primary"
                  size="sm"
                  icon={<ArrowUpRight className="w-4 h-4 stroke-[2.5]" />}
                >
                  {faqSectionContent.supportCard.ctaLabel}
                </Button>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/18 border border-white/15 text-xs font-heading font-bold text-white transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>{faqSectionContent.supportCard.phone}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Numbered Interactive Accordion Deck */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const numberLabel = `0${index + 1}`;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: index * 0.06,
                    duration: 0.45,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`relative rounded-2xl border overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? "bg-white border-primary/70 shadow-xl ring-1 ring-primary/15"
                      : "bg-slate-50/75 border-slate-200/90 hover:bg-white hover:border-primary/40 shadow-xs"
                  }`}
                >
                  {/* Active Left Amber Accent Bar */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-1 transition-colors duration-300 ${
                      isOpen ? "bg-primary" : "bg-transparent"
                    }`}
                  />

                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full flex items-start sm:items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                  >
                    <div className="flex items-start sm:items-center gap-4 min-w-0">
                      <span
                        className={`w-9 h-9 rounded-xl font-heading font-black text-xs flex items-center justify-center shrink-0 transition-colors duration-300 tabular-nums ${
                          isOpen
                            ? "bg-primary text-secondary shadow-sm"
                            : "bg-secondary text-primary"
                        }`}
                      >
                        {numberLabel}
                      </span>

                      <div className="min-w-0">
                        <span className="block text-[10px] font-heading font-extrabold uppercase tracking-widest text-primary mb-1">
                          {faq.category}
                        </span>
                        <span
                          className={`block font-heading font-bold text-base sm:text-lg leading-snug transition-colors ${
                            isOpen ? "text-secondary" : "text-secondary/90"
                          }`}
                        >
                          {faq.q}
                        </span>
                      </div>
                    </div>

                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors mt-0.5 sm:mt-0 ${
                        isOpen
                          ? "bg-secondary text-primary"
                          : "bg-white border border-slate-200 text-slate-600"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4 stroke-[2.8]" />
                      ) : (
                        <Plus className="w-4 h-4 stroke-[2.8]" />
                      )}
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.3,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-3 pl-18 sm:pl-19 text-sm sm:text-[15px] text-slate-600 leading-relaxed border-t border-slate-100">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
