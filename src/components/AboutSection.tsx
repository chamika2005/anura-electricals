import { motion, useReducedMotion } from 'framer-motion';
import { Award, Briefcase, CalendarClock, CheckCircle2, FileCheck2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

const CREDENTIAL_ICONS = [Award, CalendarClock, Briefcase, FileCheck2, CheckCircle2];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="bg-[#F7F6F3] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Copy & Official Credentials */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#790E28]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.2em] text-[#790E28] uppercase">
                About ANURA ELECTRICALS
              </span>
            </div>

            <h2 className="font-editorial text-section-title font-semibold text-[#25272B]">
              Engineering Reliable Connections.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#25272B]/80 sm:text-lg">
              ANURA ELECTRICALS is a Sri Lankan electrical contracting company specializing in HT
              and LT power lines, electrical substations, power distribution lines and
              infrastructure rehabilitation.
            </p>

            {/* Official Credentials Strip */}
            <div className="mt-9 space-y-3.5">
              {COMPANY_INFO.credentials.map((credential, idx) => {
                const Icon = CREDENTIAL_ICONS[idx % CREDENTIAL_ICONS.length];
                return (
                  <div
                    key={credential}
                    className="flex items-center gap-4 rounded-sm border border-[#EAE8E6] bg-white px-5 py-4 shadow-xs transition-colors duration-200 hover:border-[#790E28]/30"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#790E28]/8 text-[#790E28]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-semibold tracking-wide text-[#25272B] sm:text-base">
                      {credential}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Editorial Photography with Burgundy & Gold Architectural Framing */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
            className="relative lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="absolute -right-3 -bottom-3 h-full w-full rounded-sm border border-[#F5D51B]/70 bg-[#790E28]/6 sm:-right-5 sm:-bottom-5"
            />
            <div className="relative overflow-hidden rounded-sm bg-[#400716] shadow-xl">
              <img
                src="/images/about-engineering.jpg"
                alt="Electrical substation switchyard and high-voltage engineering infrastructure"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="glass-panel-burgundy absolute inset-x-4 bottom-4 rounded-sm px-5 py-3.5 sm:inset-x-6 sm:bottom-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#F5D51B] uppercase">
                      Established Credibility
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-white">
                      C.E.B. 1998 • Nearly 30 Years • 3,000+ Projects
                    </p>
                  </div>
                  <span className="h-8 w-0.5 bg-[#F5D51B]/60" aria-hidden="true" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
