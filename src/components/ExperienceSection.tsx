import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarClock, Zap } from 'lucide-react';

interface RepeatableCounterProps {
  target: number;
  active: boolean;
  suffix?: string;
  formatNumber?: boolean;
  durationMs?: number;
}

function RepeatableCounter({
  target,
  active,
  suffix = '',
  formatNumber = false,
  durationMs = 1500,
}: RepeatableCounterProps) {
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(prefersReducedMotion ? target : 0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    if (!active) {
      setValue(0);
      return;
    }

    let startTime: number | null = null;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [active, durationMs, prefersReducedMotion, target]);

  const formatted = formatNumber ? value.toLocaleString('en-US') : String(value);

  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="relative overflow-hidden bg-[#57091C] py-20 text-white sm:py-24"
    >
      {/* Subtle layered burgundy gradient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#790E28]/65 via-[#57091C] to-[#400716]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5D51B]/55 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Heading & Supporting Copy */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#F5D51B]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.2em] text-[#F5D51B] uppercase">
                Proven Track Record
              </span>
            </div>

            <h2
              id="experience-heading"
              className="font-editorial text-section-title font-semibold text-white"
            >
              Experience That Powers Confidence.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
              With nearly three decades of experience and more than 3,000 completed projects,
              ANURA ELECTRICALS continues to deliver reliable electrical infrastructure solutions.
            </p>
          </motion.div>

          {/* Right Statistics Cards — Equal Height & Aligned Numerical Hierarchy */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {/* Statistic 01 */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.06, ease: 'easeOut' }}
              className="glass-panel-burgundy group flex h-full flex-col justify-between rounded-sm p-7 transition-all duration-300 hover:border-[#F5D51B]/45 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#F5D51B]/35 bg-[#790E28]/70 text-[#F5D51B] transition-transform duration-300 group-hover:scale-105">
                  <CalendarClock className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold tracking-[0.2em] text-white/45 uppercase">
                  01
                </span>
              </div>

              <div className="mt-7">
                <p className="font-editorial text-5xl leading-none font-semibold tracking-tight text-[#F5D51B] sm:text-6xl">
                  <RepeatableCounter target={30} active={inView} />
                </p>
                <div className="my-4 h-px w-14 bg-[#F5D51B]/55" aria-hidden="true" />
                <p className="text-sm font-medium tracking-wide text-white/95 sm:text-base">
                  Nearly 30 Years of Experience.
                </p>
              </div>
            </motion.div>

            {/* Statistic 02 */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.14, ease: 'easeOut' }}
              className="glass-panel-burgundy group flex h-full flex-col justify-between rounded-sm p-7 transition-all duration-300 hover:border-[#F5D51B]/45 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#F5D51B]/35 bg-[#790E28]/70 text-[#F5D51B] transition-transform duration-300 group-hover:scale-105">
                  <Zap className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold tracking-[0.2em] text-white/45 uppercase">
                  02
                </span>
              </div>

              <div className="mt-7">
                <p className="font-editorial text-5xl leading-none font-semibold tracking-tight text-[#F5D51B] sm:text-6xl">
                  <RepeatableCounter target={3000} suffix="+" formatNumber active={inView} />
                </p>
                <div className="my-4 h-px w-14 bg-[#F5D51B]/55" aria-hidden="true" />
                <p className="text-sm font-medium tracking-wide text-white/95 sm:text-base">
                  Projects Completed.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
