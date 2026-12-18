import { useState, type MouseEvent } from "react";
import { ArrowUpRight, CheckCircle2, PhoneCall, ShieldCheck } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "motion/react";
import { Button, SectionTag } from "./ui";
import { ctaBannerContent } from "../data/cta";

export default function CtaBanner() {
  const [activeTrackId, setActiveTrackId] = useState(
    ctaBannerContent.tracks[0].id,
  );
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${mouseX}px ${mouseY}px, rgba(255, 183, 3, 0.16), transparent 70%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  const activeTrack =
    ctaBannerContent.tracks.find((t) => t.id === activeTrackId) ??
    ctaBannerContent.tracks[0];
  const ActiveTrackIcon = activeTrack.icon;

  return (
    <section className="py-16 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative rounded-3xl bg-secondary text-white overflow-hidden shadow-2xl border border-white/10"
        >
          {/* Mouse-Tracking Amber Spotlight */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{ background: spotlightBg }}
          />

          {/* Blueprint Grid Texture */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[2.5rem_2.5rem] pointer-events-none"
          />

          {/* Top Amber Beam */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-primary via-primary/70 to-transparent"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 p-7 sm:p-11 lg:p-14 items-center">
            {/* Left Column: Headline, Description & Primary CTAs */}
            <div className="lg:col-span-6">
              <SectionTag variant="badge" className="mb-5">
                {ctaBannerContent.tag}
              </SectionTag>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight leading-[1.08] mb-5">
                {ctaBannerContent.title}{" "}
                <span className="text-primary block sm:inline">
                  {ctaBannerContent.highlight}
                </span>
              </h2>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
                {ctaBannerContent.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Button
                  to={ctaBannerContent.cta.to}
                  variant="primary"
                  size="lg"
                >
                  {ctaBannerContent.cta.label}
                </Button>

                <Button
                  href={ctaBannerContent.secondaryCta.href}
                  variant="outline"
                  size="lg"
                  icon={<PhoneCall className="w-4 h-4 stroke-[2.3]" />}
                >
                  {ctaBannerContent.secondaryCta.label}
                </Button>
              </div>
            </div>

            {/* Right Column: Interactive Blueprint Project Scope Card */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl bg-secondary-dark/80 backdrop-blur-md border border-white/15 p-5 sm:p-7 shadow-2xl">
                {/* Architectural Corner Crosshairs */}
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 left-2.5 text-[10px] font-mono text-primary/50 select-none"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 right-2.5 text-[10px] font-mono text-primary/50 select-none"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-2.5 left-2.5 text-[10px] font-mono text-primary/50 select-none"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-2.5 right-2.5 text-[10px] font-mono text-primary/50 select-none"
                >
                  +
                </span>

                {/* Header Label */}
                <div className="flex items-center justify-between gap-2 mb-4 px-1">
                  <span className="text-[11px] font-heading font-extrabold uppercase tracking-widest text-primary">
                    {ctaBannerContent.blueprintLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-heading font-semibold text-slate-400">
                    <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                    <span>Quality & Safety First</span>
                  </span>
                </div>

                {/* Interactive Track Selector Tabs */}
                <div
                  className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-xl bg-white/5 border border-white/10 mb-6"
                  role="tablist"
                  aria-label="Select project type"
                >
                  {ctaBannerContent.tracks.map((track) => {
                    const isSelected = track.id === activeTrack.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveTrackId(track.id)}
                        className={`relative px-2.5 py-2 rounded-lg text-xs font-heading font-bold transition-colors cursor-pointer ${
                          isSelected
                            ? "text-secondary"
                            : "text-slate-300 hover:text-white"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="ctaTrackTabPill"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-lg bg-primary shadow-sm"
                          />
                        )}
                        <span className="relative z-10">{track.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated Scope Preview */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTrack.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-5 px-1"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/35 text-primary flex items-center justify-center shrink-0">
                        <ActiveTrackIcon className="w-5 h-5 stroke-[2.2]" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-heading font-extrabold text-white leading-snug">
                          {activeTrack.headline}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-1">
                          {activeTrack.summary}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-2.5 pt-3 border-t border-white/10">
                      {activeTrack.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 font-medium"
                        >
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 stroke-[2.4]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 flex items-center justify-between gap-3">
                      <Button
                        to={`/contact?service=${encodeURIComponent(activeTrack.serviceParam)}`}
                        variant="primary"
                        size="sm"
                        icon={<ArrowUpRight className="w-4 h-4 stroke-[2.5]" />}
                      >
                        Quote {activeTrack.label}
                      </Button>

                      <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                        SPEC • AG-{activeTrack.label.toUpperCase()}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
