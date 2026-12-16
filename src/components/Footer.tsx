import { ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, NAV_ITEMS, SERVICES } from '../data/siteData';

export function Footer() {
  return (
    <footer className="bg-[#400716] text-white">
      {/* Subtle Golden-Yellow Top Separator Line */}
      <div className="h-1 w-full bg-gradient-to-r from-[#790E28] via-[#F5D51B] to-[#790E28]" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="inline-block rounded-sm bg-white p-3 shadow-md">
              <img
                src={COMPANY_INFO.logoPath}
                alt="ANURA ELECTRICALS Official Logo"
                className="h-14 w-auto object-contain"
              />
            </div>

            <h2 className="font-editorial mt-5 text-2xl font-semibold tracking-wide text-white">
              {COMPANY_INFO.name}
            </h2>
            <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-[#F5D51B] uppercase">
              {COMPANY_INFO.tagline}
            </p>
            <p className="mt-2 text-xs font-medium tracking-[0.14em] text-white/85 uppercase">
              {COMPANY_INFO.companyTagline}
            </p>
            <div className="mt-4 space-y-1 text-xs text-white/75">
              {COMPANY_INFO.credentials.map((cred) => (
                <p key={cred}>{cred}</p>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#F5D51B] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors duration-200 hover:text-[#F5D51B]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#F5D51B] uppercase">
              Main Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="transition-colors duration-200 hover:text-[#F5D51B]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Telephone */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#F5D51B] uppercase">
              Contact Details
            </h3>
            <address className="mt-4 text-sm leading-relaxed text-white/80 not-italic">
              {COMPANY_INFO.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="mt-4 space-y-1.5 text-sm">
              <p>
                <span className="text-white/60">Tel: </span>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-semibold text-white transition-colors hover:text-[#F5D51B]"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="text-white/60">Landline: </span>
                <a
                  href={COMPANY_INFO.landlineHref}
                  className="font-semibold text-white transition-colors hover:text-[#F5D51B]"
                >
                  {COMPANY_INFO.landlineDisplay}
                </a>
              </p>
              <p className="text-white/75">
                <span className="text-white/60">Registered No: </span>
                {COMPANY_INFO.registrationNo}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Bottom Copyright & NUVEXA Technologies Developer Credit Strip */}
      <div className="border-t border-[#F5D51B]/25 bg-[#310410]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 px-4 py-6 text-center sm:px-6 lg:px-8">
          <p className="text-xs tracking-wide text-white/75">
            © 2026 ANURA ELECTRICALS. All Rights Reserved.
          </p>
          <p className="text-xs tracking-wide text-white/65">
            Developed by{' '}
            <a
              href="https://nuvexa-technologies.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-1 font-semibold text-white/90 transition-colors duration-200 hover:text-[#F5D51B] focus:outline-none focus-visible:text-[#F5D51B]"
            >
              <span className="relative">
                NUVEXA Technologies
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#F5D51B] transition-transform duration-300 group-hover:scale-x-100"
                />
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
