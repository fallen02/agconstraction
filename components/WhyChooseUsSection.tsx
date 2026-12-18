import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { SectionHeading } from "./ui";
import { whyChooseUsContent, whyChooseUsPillars } from "../data/whyChooseUs";

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="relative py-20 lg:py-28 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag={whyChooseUsContent.tag}
          tagVariant="pill"
          title={whyChooseUsContent.title}
          subtitle={whyChooseUsContent.subtitle}
          className="mb-14 lg:mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {whyChooseUsPillars.map((pillar, index) => {
            const Icon = pillar.icon;
            const numberLabel = `0${index + 1}`;

            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group relative bg-accent-blue/45 hover:bg-white border border-accent-border hover:border-primary/60 rounded-2xl p-6 sm:p-8 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Card Header: Icon & Step Number */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-secondary text-primary group-hover:bg-primary group-hover:text-secondary flex items-center justify-center shadow-sm transition-colors duration-300">
                    <Icon className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <span className="text-3xl font-heading font-black text-secondary/15 group-hover:text-primary/40 transition-colors tabular-nums select-none">
                    {numberLabel}
                  </span>
                </div>

                {/* Pillar Heading */}
                <h3 className="text-lg sm:text-xl font-heading font-black uppercase tracking-wide text-secondary mb-5 pb-4 border-b border-slate-200/80">
                  {pillar.title}
                </h3>

                {/* Simple Understandable Pointers */}
                <ul className="space-y-3.5 flex-1">
                  {pillar.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5 stroke-[2.4]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
