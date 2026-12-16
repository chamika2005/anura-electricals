import { motion, useReducedMotion } from 'framer-motion';
import { FileText, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Heading & Direct Action Buttons */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#790E28]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.2em] text-[#790E28] uppercase">
                Contact Us
              </span>
            </div>

            <h2 className="font-editorial text-section-title font-semibold text-[#25272B]">
              Let&apos;s Power Your Next Project.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#25272B]/80 sm:text-lg">
              Connect with ANURA ELECTRICALS for professional electrical contracting and
              infrastructure project enquiries.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#790E28] px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-all duration-200 hover:bg-[#57091C]"
              >
                <Phone className="h-4 w-4 text-[#F5D51B]" />
                <span>Call {COMPANY_INFO.phoneDisplay}</span>
              </a>

              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-sm border border-[#790E28] bg-white px-6 py-3.5 text-sm font-semibold tracking-wide text-[#790E28] transition-all duration-200 hover:bg-[#790E28]/6"
              >
                <MessageCircle className="h-4 w-4 text-[#790E28]" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Glassmorphism Contact Information Card */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="relative lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-sm bg-gradient-to-br from-[#790E28]/12 via-[#F5D51B]/12 to-[#EAE8E6]/60 blur-sm"
            />
            <div className="glass-panel-light relative rounded-sm p-7 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE8E6] pb-6">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#790E28] uppercase">
                    Official Contact Details
                  </p>
                  <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#25272B] sm:text-3xl">
                    {COMPANY_INFO.name}
                  </h3>
                </div>
                <span className="h-1 w-12 bg-[#F5D51B]" aria-hidden="true" />
              </div>

              <dl className="mt-7 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#790E28]/8 text-[#790E28]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-[#25272B]/60 uppercase">
                      Address
                    </dt>
                    <dd className="mt-1 text-base leading-relaxed font-medium text-[#25272B]">
                      {COMPANY_INFO.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#790E28]/8 text-[#790E28]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-[#25272B]/60 uppercase">
                      Telephone
                    </dt>
                    <dd className="mt-1 flex flex-col gap-1">
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="text-lg font-semibold text-[#790E28] transition-colors hover:text-[#57091C]"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                      <a
                        href={COMPANY_INFO.landlineHref}
                        className="text-base font-semibold text-[#790E28] transition-colors hover:text-[#57091C]"
                      >
                        {COMPANY_INFO.landlineDisplay} <span className="text-xs font-medium text-[#25272B]/60">(Landline)</span>
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#790E28]/8 text-[#790E28]">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-[#25272B]/60 uppercase">
                      Registered No
                    </dt>
                    <dd className="mt-1 text-base font-semibold text-[#25272B]">
                      {COMPANY_INFO.registrationNo}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
