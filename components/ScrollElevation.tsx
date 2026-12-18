import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "motion/react";

const RING_RADIUS = 20;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function ScrollElevation() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const [showButton, setShowButton] = useState(false);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setPercent(Math.round(ratio * 100));
      setShowButton(scrollTop > 280);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const dashOffset = RING_CIRCUMFERENCE * (1 - percent / 100);

  return (
    <>
      {/* Top Viewport Architectural Progress Beam */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-linear-to-r from-primary via-amber-400 to-primary origin-left z-50 pointer-events-none shadow-[0_0_12px_rgba(255,183,3,0.6)]"
      />

      {/* Floating Circular Progress Back-to-Top Control */}
      <AnimatePresence>
        {showButton && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.75, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 16 }}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={scrollToTop}
            aria-label={`Scroll to top (${percent}% scrolled)`}
            title={`Back to top (${percent}%)`}
            className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 w-12 h-12 rounded-full bg-secondary/92 backdrop-blur-md text-white shadow-2xl border border-white/15 flex items-center justify-center cursor-pointer group"
          >
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full -rotate-90"
              viewBox="0 0 48 48"
            >
              <circle
                cx="24"
                cy="24"
                r={RING_RADIUS}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="2.5"
              />
              <circle
                cx="24"
                cy="24"
                r={RING_RADIUS}
                fill="none"
                stroke="#ffb703"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <ArrowUp className="w-4 h-4 text-primary group-hover:-translate-y-0.5 transition-transform stroke-[2.5]" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
