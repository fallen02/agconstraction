import type { Route } from "./+types/about";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  HardHat,
} from "lucide-react";
import AboutSection from "../../components/AboutSection";
import PageHero from "../../components/PageHero";
import CtaBanner from "../../components/CtaBanner";
import ContactSection from "../../components/ContactSection";
import { SectionHeading, SectionTag, Button } from "../../components/ui";
import {
  aboutHistoryContent,
  aboutPageHero,
  aboutPageMeta,
  pillars,
  pillarsSectionContent,
  stats,
  team,
  teamSectionContent,
  whatWeDoContent,
} from "../../data/about";
import { CounterStat } from "../../components/ui/CouterStat";

export function meta({}: Route.MetaArgs) {
  return [
    { title: aboutPageMeta.title },
    {
      name: "description",
      content: aboutPageMeta.description,
    },
  ];
}

export default function AboutPage() {
  return (
    <div className="w-full">
      <PageHero
        title={aboutPageHero.title}
        eyebrow={aboutPageHero.eyebrow}
        subtitle={aboutPageHero.subtitle}
        highlights={aboutPageHero.highlights}
        image={aboutPageHero.image}
      />

      <AboutSection />

      {/* Section 2: Leadership & Company History */}
      <section className="relative py-20 lg:py-28 bg-slate-50/80 border-y border-slate-200/70 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B22_1px,transparent_1px),linear-gradient(to_bottom,#1E293B22_1px,transparent_1px)] bg-size-[2.5rem_2.5rem] mask-[radial-gradient(ellipse_75%_65%_at_50%_50%,#000_40%,transparent_100%)] opacity-35 pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Layered Visual & Principal Spotlight */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative"
            >
              <div className="relative pb-10 sm:pr-8">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-4/3 bg-secondary border border-slate-200 group">
                  <img
                    src={aboutHistoryContent.image}
                    alt={aboutHistoryContent.imageAlt}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-secondary/75 via-transparent to-transparent pointer-events-none"
                  />
                </div>

                {/* Secondary Industrial Photo Inset */}
                <div className="hidden sm:block absolute -bottom-2 left-6 w-44 md:w-52 aspect-4/3 rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-secondary">
                  <img
                    src={aboutHistoryContent.secondaryImage}
                    alt={aboutHistoryContent.secondaryImageAlt}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                </div>

                {/* Floating Principal Leadership Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 16 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25, duration: 0.5 }}
                  className="absolute bottom-2 right-2 sm:bottom-6 sm:right-0 bg-secondary text-white p-4 sm:p-5 rounded-2xl shadow-2xl border border-white/15 flex items-center gap-3.5 max-w-[calc(100%-1rem)] sm:max-w-xs"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary text-secondary flex items-center justify-center shrink-0 shadow-md">
                    <Award className="w-5 h-5 stroke-[2.4]" />
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-heading font-black text-white leading-tight">
                      {aboutHistoryContent.leaderBadge.name}
                    </div>
                    <div className="text-[11px] font-heading font-bold text-primary mt-0.5">
                      {aboutHistoryContent.leaderBadge.role}
                    </div>
                    <div className="text-[11px] text-slate-300 mt-0.5">
                      {aboutHistoryContent.leaderBadge.credentials}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Story & Key Clients */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <SectionTag variant="pill">{aboutHistoryContent.tag}</SectionTag>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-secondary tracking-tight leading-tight mb-6">
                {aboutHistoryContent.title}{" "}
                <span className="text-primary block sm:inline">
                  {aboutHistoryContent.highlight}
                </span>
              </h2>

              <div className="space-y-4 mb-7">
                {aboutHistoryContent.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-slate-600 text-base leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>

              {/* Client Trust Pills */}
              <div className="mb-8">
                <div className="text-[11px] font-heading font-extrabold uppercase tracking-widest text-slate-400 mb-3">
                  Trusted By Clients & Institutions
                </div>
                <div className="flex flex-wrap gap-2">
                  {aboutHistoryContent.clients.map((client) => (
                    <span
                      key={client}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-heading font-bold text-secondary shadow-2xs"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span>{client}</span>
                    </span>
                  ))}
                </div>
              </div>

              <Button
                to={aboutHistoryContent.cta.to}
                variant="primary"
                size="lg"
              >
                {aboutHistoryContent.cta.label}
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3: Mission, Vision & Values */}
      <section className="py-20 lg:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag={pillarsSectionContent.tag}
            tagVariant="pill"
            title={pillarsSectionContent.title}
            subtitle={pillarsSectionContent.subtitle}
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              const numberLabel = `0${idx + 1}`;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: idx * 0.1,
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -5 }}
                  className="group relative bg-accent-blue/40 hover:bg-white border border-accent-border hover:border-primary/60 rounded-3xl p-7 sm:p-8 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-secondary text-primary group-hover:bg-primary group-hover:text-secondary flex items-center justify-center shadow-sm transition-colors duration-300">
                        <Icon className="w-6 h-6 stroke-[2.2]" />
                      </div>
                      <span className="text-3xl font-heading font-black text-secondary/15 group-hover:text-primary/40 transition-colors tabular-nums">
                        {numberLabel}
                      </span>
                    </div>

                    <h3 className="text-xl font-heading font-extrabold text-secondary mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/70">
                    <span className="block h-1 w-8 rounded-full bg-primary/50 group-hover:w-16 group-hover:bg-primary transition-all duration-300" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Dark Navy What We Do + Specialty Matrix & Metrics */}
      <section className="relative py-20 lg:py-28 bg-secondary text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[2.5rem_2.5rem] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 w-96 h-96 rounded-full bg-primary/12 blur-3xl pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
            <div className="lg:col-span-6">
              <SectionTag variant="badge" className="mb-4">
                {whatWeDoContent.tag}
              </SectionTag>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight leading-tight mb-5">
                {whatWeDoContent.title}
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                {whatWeDoContent.subtitle}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-white/6 backdrop-blur-md border border-white/12 p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-heading font-extrabold uppercase tracking-widest text-primary mb-4">
                  <HardHat className="w-4 h-4" />
                  <span>Full-Scope Execution Specialties</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {whatWeDoContent.specialties.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-secondary-dark/70 border border-white/10 text-xs sm:text-sm font-heading font-semibold text-slate-100"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 stroke-[2.3]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, idx) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: idx * 0.08,
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl bg-white/8 backdrop-blur-md border border-white/12 p-7 text-center hover:border-primary/50 transition-colors"
              >
                <CounterStat
                  start={0}
                  end={s.value}
                  suffix={s.prifix}
                  className="text-4xl sm:text-5xl text-white mb-2"
                />
                <div className="text-sm text-slate-300 font-heading font-semibold">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Leadership & Execution Divisions */}
      <section className="py-20 lg:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag={teamSectionContent.tag}
            tagVariant="pill"
            title={teamSectionContent.title}
            subtitle={teamSectionContent.subtitle}
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {team.map((member, idx) => {
              const Icon = member.icon;
              return (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: idx * 0.1,
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -6 }}
                  className="group bg-white border border-slate-200/90 hover:border-primary/60 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-16/10 w-full overflow-hidden bg-secondary">
                      <img
                        src={member.image}
                        alt={member.imageAlt}
                        className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-linear-to-t from-secondary/85 via-secondary/20 to-transparent pointer-events-none"
                      />
                      <div className="absolute bottom-4 left-4 w-11 h-11 rounded-xl bg-primary text-secondary flex items-center justify-center shadow-lg">
                        <Icon className="w-5 h-5 stroke-[2.3]" />
                      </div>
                    </div>

                    <div className="p-6 sm:p-7">
                      <span className="inline-block text-[11px] font-heading font-extrabold uppercase tracking-wider text-primary mb-1.5">
                        {member.role}
                      </span>
                      <h3 className="text-xl font-heading font-extrabold text-secondary mb-1.5">
                        {member.name}
                      </h3>
                      <p className="text-xs font-heading font-semibold text-slate-400 mb-4">
                        {member.credentials}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {member.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Button
                      to="/contact"
                      variant="secondary"
                      size="sm"
                      icon={<ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />}
                    >
                      Connect With Team
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />

      <ContactSection />
    </div>
  );
}
