import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { SERVICES } from '../data/siteData';

export function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#790E28]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.2em] text-[#790E28] uppercase">
              Our Services
            </span>
          </div>
          <h2 className="font-editorial text-section-title font-semibold text-[#25272B]">
            Specialized Electrical Infrastructure Solutions.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#25272B]/75 sm:text-lg">
            Focused engineering execution across high-tension and low-tension power lines, 33 kV
            substations, distribution networks, and infrastructure rehabilitation.
          </p>
        </motion.div>

        {/* Five Editorial Service Presentations */}
        <div className="mt-14 space-y-14 sm:mt-18 sm:space-y-20">
          {SERVICES.map((service, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: 0.05, ease: 'easeOut' }}
                className="group grid items-center gap-8 border-t border-[#EAE8E6] pt-10 lg:grid-cols-12 lg:gap-12 lg:pt-14"
              >
                {/* Image Column */}
                <div
                  className={`relative overflow-hidden rounded-sm bg-[#400716] shadow-lg lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="glass-overlay-dark pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-300 group-hover:opacity-50"
                  />
                  {/* Selective Glassmorphism Overlay Tag */}
                  <div className="glass-panel-burgundy absolute bottom-4 left-4 rounded-sm px-4 py-2 sm:bottom-5 sm:left-5">
                    <span className="text-xs font-semibold tracking-[0.18em] text-[#F5D51B] uppercase">
                      Service {service.number} — {service.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Editorial Content Column */}
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-editorial text-4xl font-semibold text-[#790E28]/25 sm:text-5xl">
                      {service.number}
                    </span>
                    <span className="h-px flex-1 bg-[#EAE8E6]" aria-hidden="true" />
                    <span className="h-2 w-2 rounded-full bg-[#F5D51B]" aria-hidden="true" />
                  </div>

                  <h3 className="font-editorial text-subsection-title mt-4 font-semibold text-[#25272B]">
                    {service.title}
                  </h3>

                  <p className="mt-3.5 text-base leading-relaxed text-[#25272B]/80">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-l-2 border-[#790E28]/25 pl-4">
                    {service.scopePoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#25272B]/85"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#790E28]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
