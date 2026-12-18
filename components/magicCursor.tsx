import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";

type CursorMode = "default" | "interactive" | "text" | "snap";

interface SnapTarget {
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius: string;
}

const DOT_SPRING = { stiffness: 900, damping: 42, mass: 0.12 };
const RING_SPRING = { stiffness: 320, damping: 28, mass: 0.45 };

export default function MagicCursor(): React.JSX.Element | null {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringTargetX = useMotionValue(-100);
  const ringTargetY = useMotionValue(-100);

  const dotX = useSpring(mouseX, DOT_SPRING);
  const dotY = useSpring(mouseY, DOT_SPRING);
  const ringX = useSpring(ringTargetX, RING_SPRING);
  const ringY = useSpring(ringTargetY, RING_SPRING);

  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [snapTarget, setSnapTarget] = useState<SnapTarget | null>(null);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  const isVisibleRef = useRef(false);
  const snapTargetRef = useRef<SnapTarget | null>(null);
  const activeSnapElRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const finePointerQuery = window.matchMedia("(pointer: fine)");
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const updateAvailability = () => {
      setEnabled(finePointerQuery.matches && !reducedMotionQuery.matches);
    };

    updateAvailability();
    finePointerQuery.addEventListener("change", updateAvailability);
    reducedMotionQuery.addEventListener("change", updateAvailability);

    return () => {
      finePointerQuery.removeEventListener("change", updateAvailability);
      reducedMotionQuery.removeEventListener("change", updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const resetHoverState = () => {
      activeSnapElRef.current = null;
      snapTargetRef.current = null;
      setSnapTarget(null);
      setCursorLabel(null);
      setMode("default");
    };

    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      mouseX.set(clientX);
      mouseY.set(clientY);

      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
      }

      if (snapTargetRef.current) {
        const pull = 0.16;
        ringTargetX.set(
          snapTargetRef.current.x + (clientX - snapTargetRef.current.x) * pull,
        );
        ringTargetY.set(
          snapTargetRef.current.y + (clientY - snapTargetRef.current.y) * pull,
        );
      } else {
        ringTargetX.set(clientX);
        ringTargetY.set(clientY);
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) {
        resetHoverState();
        return;
      }

      const labelEl = target.closest<HTMLElement>("[data-cursor-label]");
      setCursorLabel(labelEl?.dataset.cursorLabel || null);

      const snapEl = target.closest<HTMLElement>("[data-cursor-snap]");
      if (snapEl) {
        const rect = snapEl.getBoundingClientRect();
        const style = window.getComputedStyle(snapEl);
        const padding = 8;
        const nextSnap: SnapTarget = {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          width: rect.width + padding * 2,
          height: rect.height + padding * 2,
          borderRadius: style.borderRadius || "12px",
        };
        activeSnapElRef.current = snapEl;
        snapTargetRef.current = nextSnap;
        setSnapTarget(nextSnap);
        setMode("snap");
        ringTargetX.set(nextSnap.x);
        ringTargetY.set(nextSnap.y);
        return;
      }

      activeSnapElRef.current = null;
      snapTargetRef.current = null;
      setSnapTarget(null);

      const textEl = target.closest<HTMLElement>(
        'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]), textarea, [contenteditable="true"]',
      );
      if (textEl) {
        setMode("text");
        return;
      }

      const interactiveEl = target.closest<HTMLElement>(
        'a, button, select, [role="button"], [data-cursor-hover]',
      );
      if (interactiveEl) {
        setMode("interactive");
        return;
      }

      setMode("default");
    };

    const onScroll = () => {
      const snapEl = activeSnapElRef.current;
      if (!snapEl || !snapTargetRef.current) return;
      const rect = snapEl.getBoundingClientRect();
      const updatedSnap: SnapTarget = {
        ...snapTargetRef.current,
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
      snapTargetRef.current = updatedSnap;
      setSnapTarget(updatedSnap);
      ringTargetX.set(updatedSnap.x);
      ringTargetY.set(updatedSnap.y);
    };

    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);

    const onMouseLeave = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
      setIsPressed(false);
      resetHoverState();
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("blur", onMouseLeave);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("blur", onMouseLeave);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [enabled, mouseX, mouseY, ringTargetX, ringTargetY]);

  if (!enabled) return null;

  const isLabelVisible = Boolean(cursorLabel) && mode !== "text";
  const ringWidth =
    mode === "snap" && snapTarget
      ? snapTarget.width
      : isLabelVisible
        ? 86
        : mode === "text"
          ? 3
          : mode === "interactive"
            ? 48
            : 34;
  const ringHeight =
    mode === "snap" && snapTarget
      ? snapTarget.height
      : isLabelVisible
        ? 34
        : mode === "text"
          ? 24
          : mode === "interactive"
            ? 48
            : 34;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="pointer-events-none fixed inset-0 z-[90] overflow-hidden hidden md:block"
          aria-hidden="true"
        >
          {/* Trailing Architectural Reticle / Frame */}
          <motion.div
            className="fixed top-0 left-0 flex items-center justify-center border will-change-transform backdrop-blur-[1px]"
            style={{
              x: ringX,
              y: ringY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            animate={{
              width: ringWidth,
              height: ringHeight,
              borderRadius:
                mode === "snap" && snapTarget
                  ? snapTarget.borderRadius
                  : mode === "text"
                    ? "2px"
                    : "9999px",
              scale: isPressed ? 0.86 : 1,
              backgroundColor: isLabelVisible
                ? "rgba(15, 28, 46, 0.9)"
                : mode === "snap"
                  ? "rgba(255, 183, 3, 0.1)"
                  : mode === "text"
                    ? "rgba(255, 183, 3, 0.95)"
                    : mode === "interactive"
                      ? "rgba(255, 183, 3, 0.16)"
                      : "rgba(15, 28, 46, 0.06)",
              borderColor: isLabelVisible
                ? "rgba(255, 183, 3, 0.9)"
                : mode === "text"
                  ? "rgba(255, 183, 3, 0.95)"
                  : mode === "interactive" || mode === "snap"
                    ? "rgba(255, 183, 3, 0.85)"
                    : "rgba(255, 183, 3, 0.6)",
              boxShadow:
                mode === "interactive" || isLabelVisible
                  ? "0 0 20px rgba(255, 183, 3, 0.25)"
                  : "0 0 0 1px rgba(15, 28, 46, 0.18)",
            }}
            transition={{
              type: "spring",
              stiffness: 360,
              damping: 26,
              mass: 0.7,
            }}
          >
            {/* Subtle Blueprint Axis Ticks (visible in default/interactive circular modes) */}
            {mode !== "text" && mode !== "snap" && !isLabelVisible && (
              <>
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-px h-1.5 bg-primary/80 rounded-full" />
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-px h-1.5 bg-primary/80 rounded-full" />
                <span className="absolute -left-1 top-1/2 -translate-y-1/2 h-px w-1.5 bg-primary/80 rounded-full" />
                <span className="absolute -right-1 top-1/2 -translate-y-1/2 h-px w-1.5 bg-primary/80 rounded-full" />
              </>
            )}

            {/* Optional Contextual Label Pill */}
            <AnimatePresence>
              {isLabelVisible && cursorLabel && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.15 }}
                  className="text-[10px] font-heading font-extrabold uppercase tracking-widest text-primary px-2 whitespace-nowrap"
                >
                  {cursorLabel}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Precision Inner Anchor Dot */}
          <motion.div
            className="fixed top-0 left-0 rounded-full bg-primary ring-2 ring-secondary/75 will-change-transform"
            style={{
              x: dotX,
              y: dotY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            animate={{
              width: isPressed ? 5 : 7,
              height: isPressed ? 5 : 7,
              opacity:
                mode === "snap" || mode === "text" || isLabelVisible ? 0 : 1,
              scale: mode === "interactive" ? 0.75 : isPressed ? 0.7 : 1,
            }}
            transition={{
              type: "spring",
              stiffness: 550,
              damping: 32,
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
