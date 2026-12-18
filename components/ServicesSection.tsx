import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { Button, SectionHeading } from "./ui";
import { services, servicesSectionContent } from "../data/services";

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-20 lg:py-28 bg-slate-50/80 border-y border-slate-200/70 overflow-hidden"
    >
      {/* Subtle architectural blueprint grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B22_1px,transparent_1px),linear-gradient(to_bottom,#1E293B22_1px,transparent_1px)] bg-size-[2.5rem_2.5rem] mask-[radial-gradient(ellipse_70%_60%_at_50%_50%,#000_50%,transparent_100%)] opacity-40 pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag={servicesSectionContent.tag}
          tagVariant="pill"
          title={servicesSectionContent.title}
          subtitle={servicesSectionContent.subtitle}
          className="mb-14 lg:mb-16"
        />

        {/* 2x2 Architectural Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-14">
          {services.map((service, index) => {
            const Icon = service.icon;
            const numberLabel = `0${index + 1}`;

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -5 }}
                className="group relative bg-white rounded-3xl border border-slate-200/90 hover:border-primary/60 shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden grid grid-cols-1 sm:grid-cols-12"
              >
                {/* Left Image Panel */}
                <div className="sm:col-span-5 relative min-h-56 sm:min-h-68 overflow-hidden bg-secondary">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-secondary/80 via-secondary/20 to-transparent pointer-events-none"
                  />

                  {/* Top-left Number Pill */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-secondary/85 backdrop-blur-md border border-white/15 text-xs font-heading font-black text-primary tracking-widest">
                    {numberLabel}
                  </div>

                  {/* Bottom-left Service Icon */}
                  <div className="absolute bottom-4 left-4 w-11 h-11 rounded-xl bg-primary text-secondary flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                    <Icon className="w-5 h-5 stroke-[2.3]" />
                  </div>
                </div>

                {/* Right Editorial Content Panel */}
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-heading font-extrabold uppercase tracking-widest text-primary mb-2">
                      <span className="w-5 h-0.5 bg-primary rounded-full" />
                      <span>Service {numberLabel}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-secondary group-hover:text-primary transition-colors tracking-tight leading-snug mb-3">
                      {service.title}
                    </h3>

                    <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed mb-6">
                      {service.subtitle}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-2 text-xs font-heading font-extrabold uppercase tracking-wider text-secondary hover:text-primary transition-colors"
                    >
                      <span>{servicesSectionContent.detailLinkLabel}</span>
                      <span className="w-7 h-7 rounded-full bg-accent-blue border border-accent-border group-hover:bg-primary group-hover:border-primary text-secondary flex items-center justify-center transition-all duration-300 group-hover:translate-x-0.5">
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                      </span>
                    </Link>

                    <span className="h-1 w-8 rounded-full bg-slate-200 group-hover:w-14 group-hover:bg-primary transition-all duration-300" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center">
          <Button
            to={servicesSectionContent.cta.to}
            variant="secondary"
            size="lg"
          >
            {servicesSectionContent.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
