import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { LogoSL } from './LogoSL';
import { WhatsAppIcon } from './SocialIcons';
import { buildPhoneUrl, buildWhatsAppUrl, NAV_LINKS, SITE } from '../config/site';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-[#070707]/95 backdrop-blur-md transition-colors duration-300 border-b ${
        scrolled ? 'border-[#D4AE5C]/30' : 'border-[#D4AE5C]/15'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          aria-label={`${SITE.brandFull} — Home`}
          className="inline-flex items-center min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AE5C] rounded-md"
        >
          <LogoSL />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-[13px] lg:text-[14px] font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-[#D4AE5C]'
                    : 'text-[#F4EEE3]/85 hover:text-[#E3C57E]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#D4AE5C]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <a
            href={buildPhoneUrl()}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#D4AE5C] px-5 py-2 text-[13px] font-semibold tracking-wide text-[#070707] transition-all duration-200 hover:bg-[#E3C57E] active:scale-[0.98]"
          >
            <Phone className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
            <span>Call Now</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-[#D4AE5C]/30 bg-[#0F0F0F] text-[#D4AE5C] transition-colors hover:bg-[#1A1A1A]"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Slide-Down Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[#070707] border-t border-[#D4AE5C]/20"
          >
            <nav aria-label="Mobile Navigation" className="px-4 py-5 space-y-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `flex min-h-[46px] items-center justify-between rounded-lg px-4 text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#1A1A1A] text-[#D4AE5C] border border-[#D4AE5C]/30'
                        : 'text-[#F4EEE3]/90 hover:bg-[#0F0F0F] hover:text-[#E3C57E]'
                    }`
                  }
                >
                  <span>{link.label}</span>
                  <span className="text-[#D4AE5C]/60 text-xs">›</span>
                </NavLink>
              ))}

              <div className="pt-4 mt-3 border-t border-[#D4AE5C]/20 grid grid-cols-2 gap-3">
                <a
                  href={buildPhoneUrl()}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#D4AE5C] px-4 text-[14px] font-semibold text-[#070707] transition-colors hover:bg-[#E3C57E]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Owner</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#1FA855] px-4 text-[14px] font-semibold text-[#F4EEE3] transition-colors hover:bg-[#188F46]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
