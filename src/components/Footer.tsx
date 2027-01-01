import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { LogoSL } from './LogoSL';
import { AmpText } from './BrandText';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';
import { buildPhoneUrl, buildWhatsAppUrl, NAV_LINKS, SITE } from '../config/site';

export function Footer() {
  const facebookHref = SITE.socials.facebook.trim() || '#';
  const hasFacebook = Boolean(SITE.socials.facebook.trim());

  return (
    <footer className="w-full bg-[#070707] text-[#F4EEE3] border-t border-[#D4AE5C]/20 pb-24 md:pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-9 pb-2">
        {/* Top Row */}
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between pb-7 border-b border-[#D4AE5C]/15">
          <Link
            to="/"
            aria-label={`${SITE.brandFull} Home`}
            className="inline-flex items-center"
          >
            <LogoSL />
          </Link>

          {/* Clean 2x3 grid on mobile (no orphan link), single inline row on desktop */}
          <nav
            aria-label="Footer Navigation"
            className="grid grid-cols-3 gap-x-6 gap-y-2.5 text-center w-full max-w-xs sm:max-w-sm md:flex md:w-auto md:max-w-none md:items-center md:gap-7"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[13px] text-[#F4EEE3]/75 transition-colors hover:text-[#D4AE5C] py-1"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={SITE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="S.L. Builders and Developers on Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AE5C]/35 text-[#F4EEE3]/85 transition-colors hover:border-[#D4AE5C] hover:bg-[#D4AE5C] hover:text-[#070707]"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={facebookHref}
              {...(hasFacebook ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              onClick={hasFacebook ? undefined : (e) => e.preventDefault()}
              aria-label={
                hasFacebook
                  ? 'S.L. Builders and Developers on Facebook'
                  : 'Facebook link coming soon'
              }
              title={hasFacebook ? 'Facebook' : 'Facebook (placeholder)'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AE5C]/35 text-[#F4EEE3]/85 transition-colors hover:border-[#D4AE5C] hover:bg-[#D4AE5C] hover:text-[#070707]"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Bottom Row: Call/WhatsApp buttons hidden on mobile so MobileStickyBar isn't duplicated */}
        <div className="pt-6 flex flex-col items-center gap-4">
          <div className="hidden md:flex flex-wrap items-center justify-center gap-3">
            <a
              href={buildPhoneUrl()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#D4AE5C] px-6 text-[13px] font-semibold text-[#070707] transition-colors hover:bg-[#E3C57E]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Owner</span>
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1FA855] px-6 text-[13px] font-semibold text-[#F4EEE3] transition-colors hover:bg-[#188F46]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>

          <p className="text-[12px] text-[#F4EEE3]/60 text-center tracking-wide">
            <AmpText text={SITE.copyright} />
          </p>
        </div>
      </div>
    </footer>
  );
}
