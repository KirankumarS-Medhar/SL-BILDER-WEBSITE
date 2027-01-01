import { motion } from 'framer-motion';
import {
  ClipboardCheck,
  HardHat,
  KeyRound,
  Layers,
  MapPin,
  MessageSquare,
} from 'lucide-react';
import { HeroBanner } from '../components/HeroBanner';
import { SafeImage } from '../components/SafeImage';
import { CTABanner } from '../components/CTABanner';
import { HERO_IMAGES, PROCESS_STEPS } from '../config/site';

const PROCESS_ICON_MAP = {
  message: MessageSquare,
  mapPin: MapPin,
  layers: Layers,
  clipboard: ClipboardCheck,
  hardHat: HardHat,
  key: KeyRound,
};

export function ProcessPage() {
  return (
    <div className="bg-[#F4EEE3] text-[#181818]">
      <HeroBanner
        title="Our Process"
        subtitle="A Simple and Transparent Journey"
        breadcrumb="Process"
        image={HERO_IMAGES.process}
        imageAlt="Two civil engineers in yellow hard hats and safety vests reviewing blueprints at a construction site"
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Vertical Numbered Timeline */}
          <div className="lg:col-span-7 relative">
            <ol className="relative space-y-6 sm:space-y-7">
              {PROCESS_STEPS.map((step, idx) => {
                const Icon = PROCESS_ICON_MAP[step.icon];
                const isLast = idx === PROCESS_STEPS.length - 1;
                return (
                  <motion.li
                    key={step.number}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.04 }}
                    className="relative flex items-start gap-4 sm:gap-5"
                  >
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="absolute left-[19px] sm:left-[21px] top-11 bottom-[-28px] w-[1.5px] bg-[#D4AE5C]/45"
                      />
                    )}

                    <div className="relative z-10 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-[#0F0F0F] border border-[#D4AE5C]/45 text-[13px] sm:text-[14px] font-semibold text-[#D4AE5C] shadow-sm">
                      {step.number}
                    </div>

                    <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#DFD6C5] bg-[#FBF8F2] text-[#B08A3A]">
                      <Icon className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                    </div>

                    <div className="pt-0.5 flex-1 min-w-0">
                      <div className="flex items-center gap-2 sm:hidden mb-1 text-[#B08A3A]">
                        <Icon className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
                        <span className="text-[11px] font-semibold uppercase tracking-wider">
                          Step {step.number}
                        </span>
                      </div>
                      <h2 className="font-display text-[19px] sm:text-[21px] font-semibold text-[#181818] leading-snug">
                        {step.title}
                      </h2>
                      <p className="mt-1 text-[14px] sm:text-[15px] leading-relaxed text-[#524D46]">
                        {step.description}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>

          {/* Right Vertical Dark Obsidian Card: tight heading directly above edge-to-edge photo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-[#D4AE5C]/30 bg-[#0F0F0F] shadow-xl">
              <div className="p-6 pb-4 text-center">
                <h2
                  className="font-display font-semibold leading-[1.2] text-[#F4EEE3]"
                  style={{ fontSize: 'clamp(1.65rem, 2.6vw, 2.2rem)' }}
                >
                  <span className="block">On Time.</span>
                  <span className="block mt-1">On Budget.</span>
                  <span className="block mt-1 text-[#D4AE5C]">Built to Last.</span>
                </h2>
              </div>

              <div className="relative h-[300px] md:h-[380px] w-full overflow-hidden">
                <SafeImage
                  src={HERO_IMAGES.processVilla}
                  alt="Modern illuminated house exterior at twilight"
                  variant="dark"
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover object-bottom photo-warm-hero"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0F0F0F] to-transparent"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <CTABanner
        heading="Ready to Start Your Project?"
        actionLabel="Get a Free Consultation"
        actionTo="/contact"
        backgroundImage={HERO_IMAGES.process}
      />
    </div>
  );
}
