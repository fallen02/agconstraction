import type { Route } from "./+types/services";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import PageHero from "../../components/PageHero";
import TestimonialsSection from "../../components/TestimonialsSection";
import CtaBanner from "../../components/CtaBanner";
import ContactSection from "../../components/ContactSection";
import { Button, SectionHeading, SectionTag } from "../../components/ui";
import {
  clientEngagementContent,
  detailedServices,
  howWeWorkContent,
  servicesPageHero,
  servicesPageMeta,
  servicesPageSectionContent,
} from "../../data/services";

export function meta({}: Route.MetaArgs) {
  return [
    { title: servicesPageMeta.title },
    {
      name: "description",
      content: servicesPageMeta.description,
    },
  ];
}

export default function ServicesPage() {
  return (
    <div className="w-full">
      <PageHero
        title={servicesPageHero.title}
        eyebrow={servicesPageHero.eyebrow}
        subtitle={servicesPageHero.subtitle}
        highlights={servicesPageHero.highlights}
        image={servicesPageHero.image}
      />

      {/* 04 | SCOPE OF WORK: ALL 9 SERVICES */}
      <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B12_1px,transparent_1px),linear-gradient(to_bottom,#1E293B12_1px,transparent_1px)] bg-size-[2.5rem_2.5rem] mask-[radial-gradient(ellipse_75%_65%_at_50%_50%,#000_40%,transparent_100%)] pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag={servicesPageSectionContent.tag}
            tagVariant="pill"
            title={servicesPageSectionContent.title}
            subtitle={servicesPageSectionContent.subtitle}
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {detailedServices.map((service, index) => {
              const Icon = service.icon;
              const numberLabel = `0${index + 1}`;
              const proposalTo = `/contact?service=${encodeURIComponent(service.serviceParam)}`;

              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    delay: (index % 3) * 0.08,
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -6 }}
                  className="group bg-white border border-slate-200/90 hover:border-primary/60 rounded-3xl overflow-hidden shadow-xs hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-56 w-full overflow-hidden bg-secondary">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-linear-to-t from-secondary/75 via-secondary/15 to-transparent pointer-events-none"
                      />
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-secondary/85 backdrop-blur-md border border-white/15 text-xs font-heading font-black text-primary tabular-nums">
                        {numberLabel}
                      </div>
                      <div className="absolute bottom-4 right-4 w-11 h-11 rounded-xl bg-primary text-secondary flex items-center justify-center shadow-lg">
                        <Icon className="w-5 h-5 stroke-[2.3]" />
                      </div>
                    </div>

                    <div className="p-6 sm:p-7">
                      <h3 className="text-xl font-heading font-extrabold text-secondary group-hover:text-primary transition-colors mb-2.5 leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-slate-100">
                    <Button
                      to={proposalTo}
                      variant="secondary"
                      size="sm"
                      className="w-full"
                      icon={<ArrowUpRight className="w-4 h-4 stroke-[2.5]" />}
                    >
                      {servicesPageSectionContent.cardCtaLabel}
                    </Button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05 | HOW WE WORK: 5-STEP EXECUTION CAPABILITIES */}
      <section className="relative py-20 lg:py-28 bg-secondary text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[2.5rem_2.5rem] pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <SectionTag variant="badge" className="mb-4">
              {howWeWorkContent.tag}
            </SectionTag>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight leading-tight mb-4">
              {howWeWorkContent.title}
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {howWeWorkContent.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {howWeWorkContent.steps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="rounded-2xl bg-white/8 backdrop-blur-md border border-white/12 hover:border-primary/60 p-6 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-xl bg-primary text-secondary flex items-center justify-center shadow-md">
                        <Icon className="w-5 h-5 stroke-[2.3]" />
                      </div>
                      <span className="text-2xl font-heading font-black text-primary/40 tabular-nums">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-heading font-extrabold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 15 | CLIENT ENGAGEMENT: WORKING WITH AG CONSTRUCTIONS */}
      <section className="py-20 lg:py-28 bg-slate-50/80 border-b border-slate-200/70 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag={clientEngagementContent.tag}
            tagVariant="pill"
            title={clientEngagementContent.title}
            subtitle={clientEngagementContent.subtitle}
            className="mb-14"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {clientEngagementContent.steps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl bg-white border border-slate-200 hover:border-primary/60 p-6 sm:p-7 shadow-xs hover:shadow-xl transition-all"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-secondary text-primary font-heading font-black text-sm mb-5 tabular-nums">
                  {item.step}
                </span>
                <h3 className="text-xl font-heading font-extrabold text-secondary mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="rounded-2xl bg-accent-blue border border-accent-border p-5 text-center text-xs sm:text-sm font-heading font-semibold text-secondary max-w-3xl mx-auto">
            {clientEngagementContent.footnote}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      <CtaBanner />

      <ContactSection />
    </div>
  );
}
