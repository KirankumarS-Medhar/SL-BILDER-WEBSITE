import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { AmpText } from './BrandText';

interface HeroBannerProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
  image: string;
  imageAlt: string;
}

export function HeroBanner({
  title,
  subtitle,
  breadcrumb,
  image,
  imageAlt,
}: HeroBannerProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#070707] text-[#F4EEE3]">
      {/* Bright full-bleed architectural hero image */}
      <div className="absolute inset-0">
        <SafeImage
          src={image}
          alt={imageAlt}
          variant="dark"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          wrapperClassName="h-full w-full"
          className="h-full w-full object-cover object-[76%_center] md:object-right photo-warm-hero"
        />
        {/* Single light directional scrim strictly behind text so right 60% shines clearly */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070707]/85 via-[#070707]/35 to-[#070707]/15 md:bg-gradient-to-r md:from-[#070707]/90 md:via-[#070707]/45 md:via-38% md:to-transparent"
        />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-[260px] sm:min-h-[320px] lg:min-h-[360px] max-w-7xl flex-col justify-between px-4 sm:px-6 lg:px-8 pt-14 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="my-auto max-w-xl"
        >
          <h1
            className="font-display font-semibold tracking-tight text-[#F4EEE3] leading-[1.08] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
            style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.55rem)' }}
          >
            <AmpText text={title} />
          </h1>
          <p className="mt-3 text-[15px] sm:text-[17px] text-[#F4EEE3]/92 font-normal drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
            <AmpText text={subtitle} />
          </p>
        </motion.div>

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="pt-8 inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)]"
        >
          <Link
            to="/"
            className="text-[#F4EEE3]/80 transition-colors hover:text-[#D4AE5C]"
          >
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#D4AE5C]" aria-hidden="true" />
          <span className="text-[#D4AE5C] font-medium">{breadcrumb}</span>
        </nav>
      </div>
    </section>
  );
}
