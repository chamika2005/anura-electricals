import { motion, useReducedMotion } from 'framer-motion';
import { Award, Compass, ShieldCheck, Wrench } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/siteData';

const PILLAR_ICONS = [Award, Compass, Wrench, ShieldCheck];

export function WhyChooseSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-[#57091C] py-20 text-white sm:py-28"
    >
      {/* Subtle architectural gradient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#790E28]/60 via-[#57091C] to-[#400716]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#F5D51B]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.2em] text-[#F5D51B] uppercase">
              Why Choose Us
            </span>
          </div>
          <h2 className="font-editorial text-section-title font-semibold text-white">
            Built on Reliability. Driven by Quality.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
            Professional electrical contracting backed by extensive project experience and a
            commitment to reliable infrastructure solutions.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <motion.div
                key={item.number}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group rounded-sm border border-white/15 bg-[#400716]/55 p-7 backdrop-blur-md transition-colors duration-300 hover:border-[#F5D51B]/50 sm:p-9"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#F5D51B]/35 bg-[#790E28]/60 text-[#F5D51B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-editorial text-3xl font-semibold text-white/25 transition-colors group-hover:text-[#F5D51B]/60">
                    {item.number}
                  </span>
                </div>

                <h3 className="font-editorial mt-6 text-2xl font-semibold text-white sm:text-[1.7rem]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
