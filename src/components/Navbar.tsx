import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, PhoneCall, X } from 'lucide-react';
import { COMPANY_INFO, NAV_ITEMS } from '../data/siteData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.querySelector(item.href);
        if (!el) return { href: item.href, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { href: item.href, top: Math.abs(rect.top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < 600) {
        setActiveSection(offsets[0].href);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setActiveSection(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav-light py-2.5' : 'glass-nav-hero py-3'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Official Transparent Logo — no rectangular box, soft radial mist over dark hero for legibility */}
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          className="relative flex shrink-0 items-center py-0.5 transition-transform duration-200 hover:scale-[1.015]"
          aria-label="ANURA ELECTRICALS Home"
        >
          {!scrolled && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-5 -inset-y-2 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.72) 52%, rgba(255,255,255,0) 78%)',
              }}
            />
          )}
          <img
            src={COMPANY_INFO.logoTransparentPath}
            alt="ANURA ELECTRICALS Official Logo"
            className="relative z-10 h-11 w-auto object-contain sm:h-12 lg:h-13"
          />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`relative px-3.5 py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                  scrolled
                    ? isActive
                      ? 'text-[#790E28]'
                      : 'text-[#25272B] hover:text-[#790E28]'
                    : isActive
                      ? 'text-[#F5D51B]'
                      : 'text-white/95 hover:text-[#F5D51B]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 380, damping: 32 }
                    }
                    className="absolute inset-x-3.5 -bottom-0.5 h-0.5 bg-[#F5D51B]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Animated CALL NOW Button + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          {/* Desktop & Tablet Animated CALL NOW Button */}
          <motion.a
            href={COMPANY_INFO.phoneHref}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            aria-label={`Call Now ${COMPANY_INFO.phoneDisplay}`}
            className={`group relative inline-flex items-center gap-2.5 rounded-full px-3.5 py-2 text-xs font-bold tracking-wider transition-all duration-300 sm:px-5 sm:py-2.5 ${
              scrolled
                ? 'bg-[#790E28] text-white shadow-md hover:bg-[#57091C] hover:shadow-[0_0_24px_rgba(245,213,27,0.45)]'
                : 'bg-[#F5D51B] text-[#400716] shadow-[0_6px_22px_rgba(245,213,27,0.32)] hover:bg-white hover:text-[#790E28] hover:shadow-[0_0_26px_rgba(245,213,27,0.6)]'
            }`}
          >
            {/* Subtle Animated Pulse Ring on Phone Icon */}
            <span className="relative flex h-6 w-6 items-center justify-center">
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.45, 1.45], opacity: [0.55, 0, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                  className={`absolute inset-0 rounded-full ${
                    scrolled ? 'bg-[#F5D51B]' : 'bg-[#790E28]'
                  }`}
                />
              )}
              <span
                className={`relative flex h-6 w-6 items-center justify-center rounded-full ${
                  scrolled
                    ? 'bg-[#F5D51B]/15 text-[#F5D51B]'
                    : 'bg-[#790E28]/12 text-[#790E28]'
                }`}
              >
                <PhoneCall className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12" />
              </span>
            </span>

            <span className="hidden flex-col text-left leading-none sm:flex">
              <span className="text-[10px] font-bold tracking-[0.18em] uppercase opacity-80">
                Call Now
              </span>
              <span className="mt-0.5 text-xs font-bold tracking-wide tabular-nums">
                {COMPANY_INFO.phoneDisplay}
              </span>
            </span>
            <span className="text-[11px] font-bold tracking-wider uppercase sm:hidden">
              Call Now
            </span>
          </motion.a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden ${
              scrolled
                ? 'bg-[#790E28]/8 text-[#790E28] hover:bg-[#790E28]/15'
                : 'border border-white/25 bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[#790E28]/12 bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.href;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => handleNavClick(item.href)}
                        className={`flex items-center justify-between rounded-sm px-3 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-[#790E28]/8 text-[#790E28]'
                            : 'text-[#25272B] hover:bg-[#F7F6F3] hover:text-[#790E28]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && <span className="h-2 w-2 rounded-full bg-[#F5D51B]" />}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 border-t border-[#EAE8E6] pt-4">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#790E28] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#57091C]"
                >
                  <PhoneCall className="h-4 w-4 text-[#F5D51B]" />
                  <span>CALL NOW — {COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
