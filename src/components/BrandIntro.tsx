import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { COMPANY_INFO } from '../data/siteData';

const ANURA_REST = ['N', 'U', 'R', 'A'];

const SPARK_PARTICLES = [
  { id: 1, x: -120, y: -45, size: 3, delay: 0.15, duration: 2.2 },
  { id: 2, x: 135, y: -55, size: 2.5, delay: 0.3, duration: 2.4 },
  { id: 3, x: -160, y: 35, size: 2, delay: 0.45, duration: 2.1 },
  { id: 4, x: 155, y: 40, size: 3, delay: 0.25, duration: 2.5 },
  { id: 5, x: -70, y: -75, size: 2, delay: 0.6, duration: 2.0 },
  { id: 6, x: 85, y: 70, size: 2.5, delay: 0.5, duration: 2.3 },
];

export function BrandIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(true);

  useEffect(() => {
    if (!visible) return;

    const totalDuration = prefersReducedMotion ? 800 : 3400;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, totalDuration);

    return () => window.clearTimeout(timer);
  }, [visible, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-label="ANURA ELECTRICALS cinematic brand introduction"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.02 }}
          transition={{ duration: prefersReducedMotion ? 0.25 : 0.65, ease: 'easeInOut' }}
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#180207] px-6"
        >
          {/* Deep Burgundy Cinematic Radial Backdrop */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(121,14,40,0.42) 0%, rgba(64,7,22,0.88) 48%, rgba(20,2,7,1) 100%)',
            }}
          />

          {/* Stage 01: Center Golden Electrical Glow & Subtle Particles */}
          {!prefersReducedMotion && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.3 }}
                animate={{ opacity: [0, 0.85, 0.45], scale: [0.3, 1.15, 1] }}
                transition={{ duration: 1.4, ease: 'easeOut' }}
                className="pointer-events-none absolute h-64 w-64 rounded-full sm:h-80 sm:w-80"
                style={{
                  background:
                    'radial-gradient(circle, rgba(245,213,27,0.28) 0%, rgba(214,164,59,0.1) 45%, rgba(64,7,22,0) 75%)',
                }}
              />

              {/* Tiny Initial Electrical Spark */}
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 1, 0], scale: [0.4, 1.6, 0.2] }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="pointer-events-none absolute h-2.5 w-2.5 rounded-full bg-[#F5D51B] shadow-[0_0_24px_8px_rgba(245,213,27,0.85)]"
              />

              {/* Drifting Luminous Micro-Particles */}
              {SPARK_PARTICLES.map((p) => (
                <motion.span
                  key={p.id}
                  aria-hidden="true"
                  initial={{ opacity: 0, x: 0, y: 0 }}
                  animate={{
                    opacity: [0, 0.85, 0],
                    x: p.x,
                    y: p.y,
                  }}
                  transition={{
                    duration: p.duration,
                    delay: p.delay,
                    ease: 'easeOut',
                  }}
                  style={{ width: p.size, height: p.size }}
                  className="pointer-events-none absolute rounded-full bg-[#F5D51B] shadow-[0_0_10px_rgba(245,213,27,0.8)]"
                />
              ))}
            </>
          )}

          {/* Main Centerpiece Choreography */}
          <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
            {/* Stages 02–04: Typographic Reveal (ANURA + ELECTRICALS), then dissolves smoothly into Stage 05 Official Logo */}
            <div className="relative flex min-h-[150px] w-full items-center justify-center sm:min-h-[175px]">
              {/* Typographic Reveal Layer */}
              <motion.div
                initial={{ opacity: 1 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: [1, 1, 0] }
                }
                transition={{
                  duration: prefersReducedMotion ? 0.1 : 2.15,
                  times: [0, 0.82, 1],
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 flex flex-col items-center justify-center"
              >
                {/* Stages 02 & 03: 'A' then 'N U R A' */}
                <div className="relative flex items-baseline justify-center">
                  {/* Stage 02: Illuminated First Letter 'A' */}
                  <motion.span
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 1.15, filter: 'blur(6px)' }
                    }
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 0.55, delay: 0.25, ease: 'easeOut' }}
                    className="font-editorial text-5xl font-semibold tracking-[0.12em] text-white sm:text-7xl"
                    style={{
                      textShadow:
                        '0 0 24px rgba(245,213,27,0.75), 0 0 48px rgba(214,164,59,0.45)',
                    }}
                  >
                    A
                  </motion.span>

                  {/* Stage 03: Remaining Letters 'N U R A' */}
                  {ANURA_REST.map((char, idx) => (
                    <motion.span
                      key={char + idx}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 8, filter: 'blur(5px)' }
                      }
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      transition={{
                        duration: 0.42,
                        delay: 0.65 + idx * 0.11,
                        ease: 'easeOut',
                      }}
                      className="font-editorial text-5xl font-semibold tracking-[0.12em] text-white sm:text-7xl"
                      style={{
                        textShadow:
                          '0 0 18px rgba(245,213,27,0.45), 0 0 36px rgba(214,164,59,0.25)',
                      }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </div>

                {/* Stage 04: ELECTRICALS + Golden Electrical Energy Line */}
                <motion.div
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 1.2, ease: 'easeOut' }}
                  className="mt-2 flex flex-col items-center"
                >
                  <span className="text-xs font-semibold tracking-[0.42em] text-[#F5D51B] uppercase sm:text-sm">
                    ELECTRICALS
                  </span>
                  <div className="relative mt-3 h-[1.5px] w-44 overflow-hidden bg-white/10 sm:w-64">
                    {!prefersReducedMotion && (
                      <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{
                          duration: 0.75,
                          delay: 1.3,
                          ease: 'easeInOut',
                        }}
                        className="h-full w-2/3 bg-gradient-to-r from-transparent via-[#F5D51B] to-transparent shadow-[0_0_12px_#F5D51B]"
                      />
                    )}
                  </div>
                </motion.div>
              </motion.div>

              {/* Stage 05: Genuine Official ANURA ELECTRICALS Logo Reveal */}
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.94 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.2 : 0.65,
                  delay: prefersReducedMotion ? 0 : 1.95,
                  ease: 'easeOut',
                }}
                className="relative flex items-center justify-center rounded-sm bg-white px-6 py-4 shadow-[0_0_50px_rgba(245,213,27,0.22)] ring-1 ring-[#F5D51B]/35"
              >
                <img
                  src={COMPANY_INFO.logoPath}
                  alt="ANURA ELECTRICALS Official Logo"
                  className="relative z-10 h-16 w-auto object-contain sm:h-24"
                />
              </motion.div>
            </div>

            {/* Stage 06: Tagline Reveal with Subtle Golden Light Sweep */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.55,
                delay: prefersReducedMotion ? 0 : 2.35,
                ease: 'easeOut',
              }}
              className="relative mt-4 overflow-hidden px-4 py-1"
            >
              <p className="text-[11px] font-semibold tracking-[0.28em] text-[#F5D51B] uppercase sm:text-xs">
                {COMPANY_INFO.tagline}
              </p>
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  initial={{ x: '-120%' }}
                  animate={{ x: '160%' }}
                  transition={{ duration: 0.85, delay: 2.45, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                />
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
