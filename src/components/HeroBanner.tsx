import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { SafeImage } from './SafeImage';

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
      {/* Right-aligned background architectural image */}
      <div className="absolute inset-0">
        <SafeImage
          src={image}
          alt={imageAlt}
          variant="dark"
          loading="eager"
          wrapperClassName="h-full w-full"
          className="h-full w-full object-cover object-center sm:object-right photo-warm-hero"
        />
        {/* Pure black left-to-right gradient eliminating any cool sky cast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070707] via-[#070707]/85 md:via-[#070707]/70 to-[#070707]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-[#070707]/35"
        />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-[270px] sm:min-h-[320px] lg:min-h-[360px] max-w-7xl flex-col justify-between px-4 sm:px-6 lg:px-8 pt-14 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="my-auto max-w-xl"
        >
          <h1
            className="font-display font-semibold tracking-tight text-[#F4EEE3] leading-[1.08]"
            style={{ fontSize: 'clamp(2.25rem, 4.8vw, 3.6rem)' }}
          >
            {title}
          </h1>
          <p className="mt-3 text-[15px] sm:text-[17px] text-[#F4EEE3]/85 font-normal">
            {subtitle}
          </p>
        </motion.div>

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="pt-8 inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] tracking-wide"
        >
          <Link
            to="/"
            className="text-[#F4EEE3]/65 transition-colors hover:text-[#D4AE5C]"
          >
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#D4AE5C]/70" aria-hidden="true" />
          <span className="text-[#D4AE5C] font-medium">{breadcrumb}</span>
        </nav>
      </div>
    </section>
  );
}
