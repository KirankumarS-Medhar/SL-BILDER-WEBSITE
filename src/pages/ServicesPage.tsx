import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Box,
  FileCheck,
  Home,
  Map,
  Palette,
  Phone,
  Ruler,
} from 'lucide-react';
import { HeroBanner } from '../components/HeroBanner';
import { SafeImage } from '../components/SafeImage';
import { CTABanner } from '../components/CTABanner';
import { AmpText } from '../components/BrandText';
import { WhatsAppIcon } from '../components/SocialIcons';
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  HERO_IMAGES,
  SERVICES,
} from '../config/site';

const SERVICE_ICON_MAP = {
  home: Home,
  ruler: Ruler,
  map: Map,
  fileCheck: FileCheck,
  box: Box,
  palette: Palette,
};

export function ServicesPage() {
  return (
    <div className="bg-[#F4EEE3] text-[#181818]">
      <HeroBanner
        title="Our Services"
        subtitle="End-to-End Construction Solutions"
        breadcrumb="Services"
        image={HERO_IMAGES.services}
        imageAlt="Active multi-story concrete RCC building construction site with tower crane at golden dusk"
      />

      {/* 6 Service Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICON_MAP[service.icon];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#DFD6C5] bg-[#FBF8F2] shadow-sm transition-all duration-300 hover:border-[#D4AE5C]/55 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EBE3D5]">
                  <SafeImage
                    src={service.image}
                    alt={service.alt}
                    variant="light"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding={idx === 0 ? 'sync' : 'async'}
                    fetchPriority={idx === 0 ? 'high' : undefined}
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover photo-warm-card transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="relative px-5 pt-0 pb-6 flex flex-1 flex-col">
                  <div className="-mt-6 mb-3.5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AE5C]/50 bg-[#0F0F0F] text-[#D4AE5C] shadow-md">
                    <Icon className="h-5 w-5 stroke-[1.9]" aria-hidden="true" />
                  </div>

                  <h2 className="font-display text-[19px] sm:text-[20px] font-semibold leading-snug text-[#181818]">
                    <AmpText text={service.title} />
                  </h2>

                  <p className="mt-2 text-[14px] leading-relaxed text-[#524D46] flex-1">
                    {service.shortDesc}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#E6DEC9]">
                    <a
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-[13px] font-semibold text-[#8F6E27] transition-colors hover:text-[#181818]"
                    >
                      <span>Enquire on WhatsApp</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <CTABanner
        heading="Need Expert Advice?"
        subtext="Talk to our civil engineers for a customized solution."
        backgroundImage={HERO_IMAGES.services}
        customActions={
          <>
            {/* Mobile shows single action so Call/WhatsApp don't duplicate MobileStickyBar */}
            <Link
              to="/contact"
              className="inline-flex md:hidden min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#D4AE5C] px-7 text-[14px] font-semibold text-[#070707] transition-colors hover:bg-[#E3C57E]"
            >
              <span>Request a Site Visit</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <div className="hidden md:flex items-center gap-3">
              <a
                href={buildPhoneUrl()}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#D4AE5C] px-6 text-[14px] font-semibold text-[#070707] transition-colors hover:bg-[#E3C57E]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Owner</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello S.L. Builders & Developers, I would like to speak with your civil engineers about my project.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#1FA855] px-6 text-[14px] font-semibold text-[#F4EEE3] transition-colors hover:bg-[#188F46]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </>
        }
      />
    </div>
  );
}
