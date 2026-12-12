import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECT_GALLERY,
  type ProjectCategory,
} from '../data/siteData';

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredItems =
    selectedCategory === 'All'
      ? PROJECT_GALLERY
      : PROJECT_GALLERY.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section id="projects" className="bg-[#F7F6F3] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#790E28]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.2em] text-[#790E28] uppercase">
                Projects &amp; Infrastructure Portfolio
              </span>
            </div>
            <h2 className="font-editorial text-section-title font-semibold text-[#25272B]">
              Our Work. Our Commitment.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#25272B]/75 sm:text-base">
              Explore the electrical infrastructure work and project categories associated with
              ANURA ELECTRICALS. Representative infrastructure visuals are shown as placeholders
              until genuine company project photography is added.
            </p>
          </motion.div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Project categories"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-sm px-3.5 py-2 text-xs font-semibold tracking-wide transition-all duration-200 sm:text-sm ${
                    active
                      ? 'bg-[#790E28] text-white shadow-sm ring-1 ring-[#F5D51B]/60'
                      : 'border border-[#EAE8E6] bg-white text-[#25272B]/80 hover:border-[#790E28]/40 hover:text-[#790E28]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Asymmetric Gallery Grid */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className={`group relative overflow-hidden rounded-sm bg-[#400716] shadow-md ${
                  item.aspect === 'wide' && selectedCategory === 'All'
                    ? 'lg:col-span-2'
                    : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="block h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D51B]"
                  aria-label={`View ${item.title} in lightbox`}
                >
                  <div className="relative h-72 w-full overflow-hidden sm:h-80">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="glass-overlay-dark absolute inset-0 opacity-80 transition-opacity duration-300 group-hover:opacity-90" />

                    {/* Top-right expand indicator */}
                    <span className="glass-panel-burgundy absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-sm text-white opacity-90 transition-transform duration-200 group-hover:scale-105">
                      <Expand className="h-4 w-4 text-[#F5D51B]" />
                    </span>

                    {/* Bottom glassmorphic caption overlay */}
                    <div className="absolute inset-x-4 bottom-4 rounded-sm border border-white/15 bg-[#400716]/65 p-4 backdrop-blur-md">
                      <span className="text-[11px] font-semibold tracking-[0.16em] text-[#F5D51B] uppercase">
                        {item.category}
                      </span>
                      <h3 className="font-editorial mt-1 text-xl font-semibold text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#25272B]/90 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className="relative w-full max-w-4xl overflow-hidden rounded-sm border border-white/15 bg-[#400716] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#25272B]/80 text-white transition-colors hover:bg-[#790E28]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative bg-black">
                <img
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.imageAlt}
                  className="max-h-[70vh] w-full object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredItems.length) % filteredItems.length,
                        )
                      }
                      aria-label="Previous image"
                      className="absolute top-1/2 left-3 -translate-y-1/2 rounded-sm bg-[#400716]/80 p-2.5 text-white transition-colors hover:bg-[#790E28]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                      }
                      aria-label="Next image"
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-sm bg-[#400716]/80 p-2.5 text-white transition-colors hover:bg-[#790E28]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="border-t border-white/15 px-6 py-4 text-white">
                <span className="text-xs font-semibold tracking-[0.18em] text-[#F5D51B] uppercase">
                  {activeLightboxItem.category}
                </span>
                <h3 className="font-editorial mt-1 text-2xl font-semibold">
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-1 text-xs text-white/75 sm:text-sm">
                  {activeLightboxItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
