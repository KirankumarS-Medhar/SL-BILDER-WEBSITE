import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, Calendar, Phone, Star, User } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { CTABanner } from '../components/CTABanner';
import { WhatsAppIcon } from '../components/SocialIcons';
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  EXPERTISE_ITEMS,
  HERO_IMAGES,
  HOME_STATS,
  SITE,
} from '../config/site';

export function HomePage() {
  const scrollToExpertise = () => {
    const el = document.getElementById('expertise-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F4EEE3] text-[#181818]">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#070707] text-[#F4EEE3]">
        <div className="absolute inset-0">
          <SafeImage
            src={HERO_IMAGES.home}
            alt="Modern luxury two-story villa illuminated warmly at night"
            variant="dark"
            loading="eager"
            wrapperClassName="h-full w-full"
            className="h-full w-full object-cover object-center lg:object-right photo-warm-hero"
          />
          {/* Pure black left-to-right fade into warm dusk villa */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#070707] via-[#070707]/85 md:via-[#070707]/70 to-[#070707]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-[#070707]/35"
          />
        </div>

        <div className="relative mx-auto flex min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] max-w-7xl flex-col justify-between px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="my-auto max-w-xl"
          >
            <h1
              className="font-display font-semibold tracking-tight leading-[1.06]"
              style={{ fontSize: 'clamp(2.5rem, 5.4vw, 4.35rem)' }}
            >
              <span className="block text-[#F4EEE3]">Building Dreams...</span>
              <span className="block text-[#D4AE5C] mt-1">Creating Landmarks.</span>
            </h1>

            <p className="mt-5 text-[15px] sm:text-[17px] text-[#F4EEE3]/90 font-normal">
              {SITE.subtitle}
            </p>
            <p className="mt-1.5 text-[14px] sm:text-[15px] text-[#D4AE5C]/90 font-medium">
              {SITE.tagline} | Harihar, Karnataka
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={buildPhoneUrl()}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#D4AE5C] px-7 py-2.5 text-[14px] font-semibold text-[#070707] transition-all duration-200 hover:bg-[#E3C57E] active:scale-[0.98]"
              >
                <Phone className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                <span>Call Owner</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#D4AE5C]/65 bg-[#070707]/85 px-7 py-2.5 text-[14px] font-semibold text-[#F4EEE3] transition-all duration-200 hover:border-[#E3C57E] hover:bg-[#1A1A1A] active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#1FA855]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Subtle Scroll Down Indicator */}
          <div className="pt-10 flex justify-center">
            <button
              type="button"
              onClick={scrollToExpertise}
              aria-label="Scroll down to Our Expertise"
              className="group inline-flex items-center gap-2 text-[12px] tracking-[0.14em] uppercase text-[#F4EEE3]/65 transition-colors hover:text-[#D4AE5C] py-2 px-3"
            >
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5 text-[#D4AE5C]" />
              <span>Scroll Down</span>
            </button>
          </div>
        </div>
      </section>

      {/* Trust Stats Bar */}
      <section
        aria-label="Trust Credentials"
        className="w-full bg-[#0F0F0F] border-y border-[#D4AE5C]/30"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-[#D4AE5C]/20 sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
            {HOME_STATS.map((stat) => (
              <div
                key={stat.id}
                className="flex items-center justify-center gap-3.5 py-5 sm:py-6 px-4 text-left"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AE5C]/30 bg-[#1A1A1A] text-[#D4AE5C]">
                  {stat.icon === 'star' && (
                    <Star className="h-5 w-5 fill-[#D4AE5C] text-[#D4AE5C]" aria-hidden="true" />
                  )}
                  {stat.icon === 'calendar' && (
                    <Calendar className="h-5 w-5" aria-hidden="true" />
                  )}
                  {stat.icon === 'user' && (
                    <User className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <p className="text-[15px] font-semibold text-[#F4EEE3] leading-tight">
                    {stat.title}
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#D4AE5C]/90">
                    {stat.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Expertise Section */}
      <section
        id="expertise-section"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2
            className="font-display font-semibold text-[#181818]"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.6rem)' }}
          >
            Our Expertise
          </h2>
          <p className="mt-2 text-[15px] sm:text-[16px] text-[#524D46]">
            Complete Civil Solutions Under One Roof
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 lg:gap-6">
          {EXPERTISE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
            >
              <Link
                to="/services"
                className="group relative block overflow-hidden rounded-2xl border border-[#D4AE5C]/20 bg-[#0F0F0F] aspect-[16/10] shadow-sm transition-all duration-300 hover:border-[#D4AE5C]/60 hover:shadow-lg"
              >
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  variant="dark"
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover photo-warm-card transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070707]/90 via-[#070707]/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between">
                  <span className="font-sans text-[16px] sm:text-[18px] font-semibold text-[#F4EEE3] tracking-tight group-hover:text-[#E3C57E] transition-colors">
                    {item.title}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <CTABanner
        heading="Let's Build Together"
        subtext="Your Dream. Our Commitment."
        actionLabel="Get a Free Consultation"
        actionTo="/contact"
        backgroundImage={HERO_IMAGES.home}
      />
    </div>
  );
}
