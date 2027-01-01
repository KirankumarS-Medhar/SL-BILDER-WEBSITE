import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AmpText } from './BrandText';
import { SafeImage } from './SafeImage';

interface CTABannerProps {
  heading: string;
  subtext?: string;
  actionLabel?: string;
  actionTo?: string;
  customActions?: ReactNode;
  leadingIcon?: ReactNode;
  backgroundImage?: string;
}

export function CTABanner({
  heading,
  subtext,
  actionLabel,
  actionTo = '/contact',
  customActions,
  leadingIcon,
  backgroundImage = '/images/hero-home.jpg',
}: CTABannerProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#070707] border-t border-[#D4AE5C]/25">
      {/* Subtle faded architectural edge photography */}
      <div aria-hidden="true" className="absolute inset-0 opacity-20">
        <SafeImage
          src={backgroundImage}
          alt=""
          variant="dark"
          wrapperClassName="h-full w-full"
          className="h-full w-full object-cover object-center photo-warm-hero"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070707] via-[#070707]/90 to-[#070707]" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:px-8 py-9 md:flex-row md:items-center md:py-11">
        <div className="flex items-center gap-4">
          {leadingIcon && (
            <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AE5C]/35 bg-[#0F0F0F] text-[#D4AE5C]">
              {leadingIcon}
            </div>
          )}
          <div>
            <h2
              className="font-display font-semibold text-[#F4EEE3] leading-snug"
              style={{ fontSize: 'clamp(1.45rem, 2.5vw, 2rem)' }}
            >
              <AmpText text={heading} />
            </h2>
            {subtext && (
              <p className="mt-1 text-[14px] sm:text-[15px] text-[#F4EEE3]/78">
                <AmpText text={subtext} />
              </p>
            )}
          </div>
        </div>

        {customActions ? (
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {customActions}
          </div>
        ) : (
          actionLabel && (
            <Link
              to={actionTo}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#D4AE5C] px-7 py-2.5 text-[14px] font-semibold text-[#070707] transition-all duration-200 hover:bg-[#E3C57E] active:scale-[0.98]"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )
        )}
      </div>
    </section>
  );
}
