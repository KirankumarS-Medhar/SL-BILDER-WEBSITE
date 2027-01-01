import { motion } from 'framer-motion';
import {
  Award,
  Calendar,
  Clock,
  MapPin,
  SearchCheck,
  Star,
  ThumbsUp,
} from 'lucide-react';
import { HeroBanner } from '../components/HeroBanner';
import { SafeImage } from '../components/SafeImage';
import { CTABanner } from '../components/CTABanner';
import { AmpText } from '../components/BrandText';
import { HERO_IMAGES, SITE, VALUE_ITEMS } from '../config/site';

const VALUE_ICON_MAP = {
  award: Award,
  clock: Clock,
  searchCheck: SearchCheck,
  thumbsUp: ThumbsUp,
};

export function AboutPage() {
  return (
    <div className="bg-[#F4EEE3] text-[#181818]">
      <HeroBanner
        title="About Us"
        subtitle="Building with Integrity"
        breadcrumb="About"
        image={HERO_IMAGES.about}
        imageAlt="Modern concrete and glass villa exterior illuminated at warm dusk"
      />

      {/* Story Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-18 pb-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left House Photo with Pinned Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-[#DFD6C5] bg-[#EBE3D5] shadow-md aspect-[4/3]">
              <SafeImage
                src={HERO_IMAGES.aboutHouse}
                alt="Completed modern duplex residence built in Harihar style"
                variant="light"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover photo-warm-card"
              />
            </div>

            <div className="absolute -bottom-4 right-3 sm:right-5 rounded-xl border border-[#D4AE5C]/50 bg-[#0F0F0F] px-5 py-3 text-center shadow-lg">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#D4AE5C]">
                Since
              </p>
              <p className="font-display text-[17px] font-semibold text-[#F4EEE3] leading-tight mt-0.5">
                {SITE.foundedDate}
              </p>
            </div>
          </motion.div>

          {/* Right Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="lg:col-span-7 pt-2 lg:pt-0"
          >
            <h2
              className="font-display font-semibold text-[#181818]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.45rem)' }}
            >
              <AmpText text={SITE.brandFull} />
            </h2>

            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.75] text-[#524D46] max-w-2xl">
              Founded in {SITE.foundedDate} by{' '}
              <strong className="font-semibold text-[#181818]">{SITE.founderName}</strong> (
              {SITE.founderCredentials}), S.L. Builders and Developers handles civil construction,
              architectural planning, 2D/3D design, structural estimation, and land development across{' '}
              {SITE.serviceArea}.
            </p>
            <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.75] text-[#524D46] max-w-2xl">
              Every residential and commercial project is planned with clear drawings, item-wise cost
              estimates, and direct site supervision. Our focus stays simple: solid workmanship,
              honest timelines, and{' '}
              <span className="font-semibold text-[#181818]">satisfaction with work</span>.
            </p>

            {/* Handwritten Signature */}
            <div className="mt-7 pt-5 border-t border-[#DFD6C5]">
              <p
                className="font-signature text-[40px] sm:text-[46px] text-[#181818] leading-none"
                aria-label={`${SITE.founderName} signature`}
              >
                {SITE.founderName}
              </p>
              <p className="mt-1.5 text-[13px] font-medium text-[#524D46]">
                <AmpText text={`Founder & Director | ${SITE.founderCredentialsShort}`} />
              </p>
            </div>
          </motion.div>
        </div>

        {/* Authentic Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-14 sm:mt-16 rounded-2xl border border-[#D4AE5C]/35 bg-[#FBF8F2] shadow-sm overflow-hidden"
        >
          <div className="grid grid-cols-1 divide-y divide-[#DFD6C5] sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
            <div className="flex items-center justify-center gap-3.5 px-6 py-6">
              <Calendar className="h-6 w-6 shrink-0 text-[#B08A3A]" aria-hidden="true" />
              <div>
                <p className="font-display text-[20px] font-semibold text-[#181818] leading-tight">
                  {SITE.foundedDate}
                </p>
                <p className="text-[13px] text-[#524D46]">Established</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3.5 px-6 py-6">
              <Star
                className="h-6 w-6 shrink-0 fill-[#D4AE5C] text-[#D4AE5C]"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-[20px] font-semibold text-[#181818] leading-tight">
                  {SITE.googleRating}
                </p>
                <p className="text-[13px] text-[#524D46]">{SITE.googleReviewsLabel}</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3.5 px-6 py-6">
              <MapPin className="h-6 w-6 shrink-0 text-[#B08A3A]" aria-hidden="true" />
              <div>
                <p className="font-display text-[19px] font-semibold text-[#181818] leading-tight">
                  <AmpText text="Harihar & Davanagere" />
                </p>
                <p className="text-[13px] text-[#524D46]">Service Area</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Our Values */}
        <div className="mt-14 sm:mt-18 pb-6">
          <h2
            className="text-center font-display font-semibold text-[#181818]"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
          >
            Our Values
          </h2>

          <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {VALUE_ITEMS.map((value, idx) => {
              const Icon = VALUE_ICON_MAP[value.icon];
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="flex flex-col items-center rounded-2xl border border-[#DFD6C5] bg-[#FBF8F2] px-4 py-7 text-center transition-colors hover:border-[#D4AE5C]/50"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AE5C]/40 bg-[#F4EEE3] text-[#B08A3A]">
                    <Icon className="h-6 w-6 stroke-[1.8]" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-[14px] sm:text-[15px] font-semibold text-[#181818]">
                    {value.title}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Your Dream Project is Our Priority"
        actionLabel="Get in Touch"
        actionTo="/contact"
        backgroundImage={HERO_IMAGES.about}
      />
    </div>
  );
}
