import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Award, PhoneCall } from 'lucide-react';
import { COMPANY_INFO, HERO_SLIDES } from '../data/siteData';

const SLIDE_DURATION_MS = 6000;

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, []);

  const activeSlide = HERO_SLIDES[currentSlide];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#400716] pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Preload hidden images to prevent flicker during slideshow transitions */}
      <div className="hidden" aria-hidden="true">
        {HERO_SLIDES.map((slide) => (
          <img key={slide.id} src={slide.image} alt="" />
        ))}
      </div>

      {/* Full-Screen Cinematic Background Slideshow with Crossfade + Ken Burns */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.img
            key={activeSlide.id}
            src={activeSlide.image}
            alt={activeSlide.alt}
            style={{ objectPosition: activeSlide.objectPosition }}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 1.08, x: '1%' }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1.01, x: '-0.8%' }
            }
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.35, ease: 'easeInOut' },
              scale: { duration: 6.5, ease: 'easeOut' },
              x: { duration: 6.5, ease: 'easeOut' },
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
      </div>

      {/* Layered Burgundy Gradient + Subtle Vignette (keeps photography visible & vibrant) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#400716]/85 via-[#57091C]/52 to-[#400716]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#400716]/85 via-transparent to-[#400716]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 70% 45%, rgba(64,7,22,0) 25%, rgba(30,4,10,0.48) 100%)',
        }}
      />

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          {/* Left Editorial Composition (no oversized rectangular box) */}
          <div className="lg:col-span-8">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-px w-9 bg-[#F5D51B]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.24em] text-[#F5D51B] uppercase">
                Sri Lankan Electrical Contractors
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
              className="font-editorial text-hero-title font-semibold text-white drop-shadow-[0_2px_18px_rgba(20,4,9,0.45)]"
            >
              Powering Progress.
              <br />
              <span className="text-[#F7F6F3]">Connecting the Future.</span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: 'easeOut' }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 drop-shadow-[0_1px_10px_rgba(20,4,9,0.45)] sm:text-lg"
            >
              Delivering reliable electrical infrastructure solutions through HT and LT power
              lines, substations and distribution network construction and rehabilitation.
            </motion.p>

            {/* Primary & Secondary CTA Buttons */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: 'easeOut' }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <motion.a
                href="#services"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="group inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#F5D51B] px-7 py-3.5 text-sm font-bold tracking-wider text-[#400716] uppercase shadow-[0_10px_28px_rgba(245,213,27,0.28)] transition-colors duration-200 hover:bg-white hover:text-[#790E28]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="group inline-flex items-center justify-center gap-2.5 rounded-sm border border-white/40 bg-[#400716]/45 px-7 py-3.5 text-sm font-semibold tracking-wider text-white uppercase backdrop-blur-md transition-all duration-200 hover:border-[#F5D51B] hover:bg-[#790E28]/70"
              >
                <PhoneCall className="h-4 w-4 text-[#F5D51B] transition-transform duration-200 group-hover:rotate-12" />
                <span>Contact Our Team</span>
              </motion.a>
            </motion.div>

            {/* Incorporated Company Achievement Highlights */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: 'easeOut' }}
              className="mt-12 border-t border-white/20 pt-7"
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
                <div>
                  <p className="font-editorial text-3xl font-semibold tracking-tight text-[#F5D51B] sm:text-4xl">
                    Nearly 30 Years
                  </p>
                  <p className="mt-1 text-xs font-semibold tracking-[0.18em] text-white/85 uppercase">
                    Of Experience
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden h-12 w-px bg-gradient-to-b from-transparent via-[#F5D51B]/65 to-transparent sm:block"
                />
                <span
                  aria-hidden="true"
                  className="h-px w-16 bg-[#F5D51B]/45 sm:hidden"
                />

                <div>
                  <p className="font-editorial text-3xl font-semibold tracking-tight text-[#F5D51B] sm:text-4xl">
                    3,000+
                  </p>
                  <p className="mt-1 text-xs font-semibold tracking-[0.18em] text-white/85 uppercase">
                    Projects Completed
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right-Side Composition: Subtle Glassmorphism Credential & Slideshow Indicator */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: 'easeOut' }}
            className="lg:col-span-4 lg:flex lg:flex-col lg:items-end"
          >
            <div className="glass-panel-burgundy w-full max-w-sm rounded-sm p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <Award className="h-4 w-4 text-[#F5D51B]" />
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#F5D51B] uppercase">
                    C.E.B. Registered Contractor
                  </span>
                </div>
                <span className="text-xs font-semibold text-white/75">
                  No. {COMPANY_INFO.registrationNo}
                </span>
              </div>

              <p className="mt-3.5 text-xs font-medium tracking-wider text-white/70 uppercase">
                Active Infrastructure Focus
              </p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeSlide.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35 }}
                  className="font-editorial mt-1 text-xl font-semibold text-white"
                >
                  {activeSlide.label}
                </motion.p>
              </AnimatePresence>

              {/* Slide Progress Dots */}
              <div
                className="mt-5 flex items-center gap-2"
                role="tablist"
                aria-label="Hero infrastructure slides"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const active = idx === currentSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show slide ${idx + 1}: ${slide.label}`}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        active
                          ? 'w-8 bg-[#F5D51B]'
                          : 'w-2.5 bg-white/35 hover:bg-white/65'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
