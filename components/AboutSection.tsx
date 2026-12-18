import {
  Building2,
  CheckCircle2,
  Layers,
  PhoneCall,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { motion } from "motion/react";
import { Button, SectionTag } from "./ui";
import { aboutSectionContent } from "../data/about";

const SERVICE_ICONS = [Building2, Layers, Wrench];

export default function AboutSection() {
  const telHref = `tel:${aboutSectionContent.phone.replace(/\s+/g, "")}`;

  return (
    <section
      id="about"
      className="relative py-20 lg:py-28 bg-white overflow-hidden"
    >
      {/* Subtle architectural grid accent */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B14_1px,transparent_1px),linear-gradient(to_bottom,#1E293B14_1px,transparent_1px)] bg-size-[2.5rem_2.5rem] mask-[radial-gradient(ellipse_55%_55%_at_18%_50%,#000_40%,transparent_100%)] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Layered Architectural Visual */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none pb-8 sm:pb-10 pr-0 sm:pr-8">
              {/* Decorative amber offset frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-6 left-6 right-2 bottom-2 rounded-3xl border-2 border-primary/35 bg-primary/5 pointer-events-none"
              />

              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/4.4] bg-slate-100 border border-slate-200 group">
                <motion.img
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  src={aboutSectionContent.image}
                  alt={aboutSectionContent.imageAlt}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-secondary/75 via-secondary/10 to-transparent pointer-events-none"
                />

                {/* Top-left Scope Pill */}
                <div className="absolute top-4 left-4 sm:top-5 sm:left-5 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-secondary/85 backdrop-blur-md border border-white/15 text-xs font-heading font-bold text-white shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span>{aboutSectionContent.scopeBadge}</span>
                </div>
              </div>

              {/* Overlapping Secondary Inset Image (Desktop / Tablet) */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="hidden sm:block absolute -bottom-2 left-6 w-44 md:w-52 aspect-4/3 rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-slate-200"
              >
                <img
                  src={aboutSectionContent.secondaryImage}
                  alt={aboutSectionContent.secondaryImageAlt}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </motion.div>

              {/* Floating Navy Execution Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.3,
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                }}
                className="absolute bottom-2 right-2 sm:bottom-6 sm:right-0 bg-secondary text-white p-4 sm:p-5 rounded-2xl shadow-2xl border border-white/15 flex items-center gap-3.5 max-w-[calc(100%-1rem)] sm:max-w-xs"
              >
                <div className="w-12 h-12 rounded-xl bg-primary text-secondary flex items-center justify-center shrink-0 shadow-md">
                  <ShieldCheck className="w-6 h-6 stroke-[2.3]" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-heading font-black text-primary leading-tight">
                    {aboutSectionContent.experienceBadge.value}
                  </div>
                  <div className="text-xs text-slate-300 font-medium mt-0.5">
                    {aboutSectionContent.experienceBadge.label}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Brand Story, Core Disciplines & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <SectionTag variant="pill">{aboutSectionContent.tag}</SectionTag>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-secondary tracking-tight leading-[1.1] mb-6">
              {aboutSectionContent.title}{" "}
              <span className="text-primary block sm:inline">
                {aboutSectionContent.highlight}
              </span>
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 pl-4 border-l-4 border-primary/80">
              {aboutSectionContent.description}
            </p>

            {/* Core Execution Disciplines */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-8">
              {aboutSectionContent.checklist.map((item, index) => {
                const Icon = SERVICE_ICONS[index] ?? CheckCircle2;
                return (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + index * 0.08, duration: 0.45 }}
                    whileHover={{ y: -3 }}
                    className="group bg-accent-blue border border-accent-border hover:border-primary/60 hover:bg-white rounded-2xl p-4 transition-all duration-300 shadow-xs hover:shadow-md flex sm:flex-col items-center sm:items-start gap-3.5 sm:gap-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/20 group-hover:bg-primary text-primary group-hover:text-secondary flex items-center justify-center shrink-0 transition-colors">
                      <Icon className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    <div className="flex-1 flex items-center justify-between sm:block w-full">
                      <span className="text-[11px] font-heading font-extrabold uppercase tracking-wider text-slate-400 hidden sm:block mb-1">
                        0{index + 1}
                      </span>
                      <div className="text-sm sm:text-base font-heading font-bold text-secondary leading-snug">
                        {item}
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 sm:hidden" />
                  </motion.div>
                );
              })}
            </div>

            {/* CTA & Direct Enquiry Bar */}
            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-5 sm:gap-7">
              <Button to={aboutSectionContent.cta.to} variant="primary" size="lg">
                {aboutSectionContent.cta.label}
              </Button>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={telHref}
                className="inline-flex items-center gap-3.5 text-secondary hover:text-primary transition-colors group cursor-pointer"
              >
                <span className="w-12 h-12 rounded-2xl bg-secondary text-primary group-hover:bg-primary group-hover:text-secondary flex items-center justify-center shadow-md transition-colors shrink-0">
                  <PhoneCall className="w-5 h-5 stroke-[2.2]" />
                </span>
                <div>
                  <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                    {aboutSectionContent.phoneLabel}
                  </div>
                  <div className="text-base sm:text-lg font-heading font-black text-secondary group-hover:text-primary transition-colors tabular-nums">
                    {aboutSectionContent.phone}
                  </div>
                </div>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
