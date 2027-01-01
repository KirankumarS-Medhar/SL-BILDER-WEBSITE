import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';
import { buildPhoneUrl, buildWhatsAppUrl } from '../config/site';

/**
 * Single clean fixed mobile bottom bar (< 768px only).
 * Hidden on desktop so there is zero duplicate floating CTA clutter.
 */
export function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden bg-[#070707]/95 backdrop-blur-md border-t border-[#D4AE5C]/30 px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={buildPhoneUrl()}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#D4AE5C] px-4 text-[14px] font-semibold text-[#070707] transition-colors active:bg-[#B08A3A]"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call Owner</span>
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#1FA855] px-4 text-[14px] font-semibold text-[#F4EEE3] transition-colors active:bg-[#188F46]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
