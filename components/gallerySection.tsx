import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import SectionTag from "./ui/SectionTag";
import { gallerySectionContent, images } from "../data/gallery";

export default function GallerySection() {
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const [loadedSrcs, setLoadedSrcs] = useState<Record<string, boolean>>({});

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const touchStartY = useRef(0);
  const touchEndY = useRef(0);

  const markImageLoaded = useCallback((src: string) => {
    setLoadedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  }, []);

  const preloadImage = useCallback(
    (index: number) => {
      const target = images[(index + images.length) % images.length];
      if (!target?.src || loadedSrcs[target.src]) return;

      const img = new Image();
      img.src = target.src;
      img.onload = () => markImageLoaded(target.src);
    },
    [loadedSrcs, markImageLoaded],
  );

  const openLightbox = (index: number) => {
    setDirection(0);
    setCurrentIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setCurrentIndex(null);
  }, []);

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length,
    );
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length,
    );
  }, []);

  useEffect(() => {
    if (currentIndex === null) return;

    preloadImage(currentIndex + 1);
    preloadImage(currentIndex - 1);
  }, [currentIndex, preloadImage]);

  useEffect(() => {
    if (currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIndex, handleNext, handlePrev, closeLightbox]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchStartY.current = e.targetTouches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = e.targetTouches[0].clientX;
    touchEndY.current = e.targetTouches[0].clientY;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const deltaX = touchStartX.current - touchEndX.current;
    const deltaY = Math.abs(touchStartY.current - touchEndY.current);

    if (Math.abs(deltaX) > 45 && deltaY < 80) {
      if (deltaX > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }

    touchStartX.current = 0;
    touchEndX.current = 0;
    touchStartY.current = 0;
    touchEndY.current = 0;
  };

  const currentImg = currentIndex !== null ? images[currentIndex] : null;
  const isCurrentLoaded = currentImg
    ? Boolean(loadedSrcs[currentImg.src])
    : false;

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 40 : dir < 0 ? -40 : 0,
      opacity: 0,
      scale: dir === 0 ? 0.94 : 0.98,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -40 : dir < 0 ? 40 : 0,
      opacity: 0,
      scale: 0.98,
    }),
  };

  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="pb-5 lg:pb-10"
        >
          <SectionTag>{gallerySectionContent.tag}</SectionTag>
          <div className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black tracking-tight leading-tight mb-4 text-secondary">
            {gallerySectionContent.title}
          </div>
        </motion.div>

        <div className="">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {images.map((image, idx) => (
              <motion.div
                key={image.id || idx}
                role="button"
                tabIndex={0}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onMouseEnter={() => preloadImage(idx)}
                onFocus={() => preloadImage(idx)}
                onClick={() => openLightbox(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLightbox(idx);
                  }
                }}
                className="group relative aspect-4/3 w-full overflow-hidden rounded-xl bg-gray-500 cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={image.thumb || image.src}
                  alt={image.title || `Gallery image ${idx + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent flex items-end justify-between p-4">
                  {image.title && (
                    <p className="text-white text-sm font-medium truncate p-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 bg-gray-100/10 rounded-lg backdrop-blur-xs">
                      {image.title}
                    </p>
                  )}
                  <span className="p-2 bg-white/15 backdrop-blur-md text-white rounded-full shrink-0 scale-90 group-hover:scale-100 transition-transform duration-300">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <AnimatePresence>
            {currentIndex !== null && currentImg && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={currentImg.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-lg select-none"
                onClick={closeLightbox}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-0 inset-x-0 p-4 sm:p-6 flex items-center justify-between z-30"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="px-3.5 py-1.5 bg-white/10 backdrop-blur-md border border-white/15 rounded-full text-xs font-semibold tracking-wider text-slate-200">
                    {currentIndex + 1} / {images.length}
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={closeLightbox}
                    aria-label="Close lightbox"
                    className="p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </motion.div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-full backdrop-blur-md transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-full backdrop-blur-md transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </motion.button>

                <div
                  className="relative max-w-[90vw] max-h-[85vh] flex flex-col items-center justify-center z-20"
                  onClick={(e) => e.stopPropagation()}
                >
                  {!isCurrentLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-9 h-9 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    </div>
                  )}

                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={currentImg.src}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-col items-center"
                    >
                      <img
                        src={currentImg.src}
                        alt={currentImg.title || `Image ${currentIndex + 1}`}
                        onLoad={() => markImageLoaded(currentImg.src)}
                        className={`max-w-[88vw] max-h-[74vh] object-contain rounded-lg shadow-2xl transition-opacity duration-300 ${
                          isCurrentLoaded ? "opacity-100" : "opacity-0"
                        }`}
                      />

                      {(currentImg.title || currentImg.caption) && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, delay: 0.08 }}
                          className="mt-4 px-5 py-3 bg-gray-600/10 backdrop-blur-md border border-white/10 rounded-xl text-center max-w-xl"
                        >
                          {currentImg.title && (
                            <h3 className="text-white text-sm font-semibold">
                              {currentImg.title}
                            </h3>
                          )}
                          {currentImg.caption && (
                            <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                              {currentImg.caption}
                            </p>
                          )}
                        </motion.div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
