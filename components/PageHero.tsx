import { Link } from "react-router";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { SectionTag } from "./ui";

interface PageHeroProps {
  title: string;
  breadcrumb?: string;
  eyebrow?: string;
  subtitle?: string;
  highlights?: string[];
  image?: string;
}

export default function PageHero({
  title,
  eyebrow = "AG Constructions",
  subtitle,
  highlights = [
    "Civil & Structural",
    "Interior Fit-Out",
    "25 Years of Experience",
  ],
  image,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-secondary text-white pt-32 pb-16 sm:pt-40 sm:pb-22 border-b border-white/10">
      {/* Architectural Background Image */}
      {image && (
        <motion.div
          initial={{ scale: 1.08, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${image}')` }}
        />
      )}

      {/* Layered Architectural Navy Gradient Overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-secondary via-secondary/90 to-secondary/55 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-secondary via-transparent to-secondary/65 pointer-events-none"
      />

      {/* Subtle Blueprint Grid & Amber Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[2.5rem_2.5rem] mask-[radial-gradient(ellipse_75%_70%_at_30%_50%,#000_35%,transparent_100%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-28 -left-24 w-96 h-96 rounded-full bg-primary/15 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Editorial Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <SectionTag variant="badge" className="mb-4">
                {eyebrow}
              </SectionTag>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black text-white tracking-tight leading-[1.08] mb-4"
            >
              {title}
            </motion.h1>

            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.16,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl"
              >
                {subtitle}
              </motion.p>
            )}
          </div>

          {/* Right Architectural Scope Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <div className="rounded-2xl bg-secondary-dark/75 backdrop-blur-md border border-white/15 p-5 shadow-2xl">
              <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-white/10">
                <span className="text-[11px] font-heading font-extrabold uppercase tracking-widest text-primary">
                  Execution Standards
                </span>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1 text-[11px] font-heading font-bold text-slate-200 hover:text-primary transition-colors"
                >
                  <span>Free Quote</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-primary" />
                </Link>
              </div>
              <ul className="space-y-2">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-xs sm:text-sm font-heading font-semibold text-slate-100"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 stroke-[2.3]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Amber Accent Rule */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-[3px] bg-linear-to-r from-primary via-primary/60 to-transparent"
      />
    </section>
  );
}
