import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ExternalLink, MapPin, Phone } from 'lucide-react';
import { HeroBanner } from '../components/HeroBanner';
import { Toast } from '../components/Toast';
import { WhatsAppIcon } from '../components/SocialIcons';
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  HERO_IMAGES,
  SERVICE_DROPDOWN_OPTIONS,
  SITE,
} from '../config/site';

interface FormValues {
  name: string;
  phone: string;
  projectType: string;
  location: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  location?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  phone: '',
  projectType: SERVICE_DROPDOWN_OPTIONS[0],
  location: '',
  message: '',
};

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const trimmedName = values.name.trim();
  const cleanedPhone = values.phone.replace(/\s+/g, '').replace(/^\+91/, '');
  const trimmedLocation = values.location.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!INDIAN_MOBILE_REGEX.test(cleanedPhone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number starting with 6-9.';
  }
  if (trimmedLocation.length < 2) {
    errors.location = 'Please enter your site location (e.g., Harihar, Guttur, Davanagere).';
  }
  if (trimmedMessage.length < 5) {
    errors.message = 'Please share a brief note about your project.';
  } else if (trimmedMessage.length > 500) {
    errors.message = 'Message must be 500 characters or fewer.';
  }
  return errors;
}

export function ContactPage() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const cleanedPhone = values.phone.replace(/\s+/g, '').replace(/^\+91/, '');
    const composedMessage = [
      'Hello S.L. Builders & Developers,',
      '',
      `Name: ${values.name.trim()}`,
      `Phone: +91 ${cleanedPhone}`,
      `Project Type: ${values.projectType}`,
      `Location: ${values.location.trim()}`,
      `Message: ${values.message.trim()}`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(composedMessage);
    setSubmittedUrl(waUrl);
    setToastMsg('Your enquiry is ready in WhatsApp.');
    setValues(INITIAL_VALUES);
    setErrors({});

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-[#F4EEE3] text-[#181818]">
      <HeroBanner
        title="Contact Us"
        subtitle="Let's Build Something Together"
        breadcrumb="Contact"
        image={HERO_IMAGES.contact}
        imageAlt="Contemporary dark-framed modern house exterior at twilight"
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Contact Details + Map */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-6"
          >
            <h2
              className="font-display font-semibold text-[#181818]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
            >
              Get in Touch
            </h2>

            <div className="space-y-4">
              <a
                href={buildPhoneUrl()}
                className="group flex items-center gap-4 rounded-2xl border border-[#DFD6C5] bg-[#FBF8F2] p-4 transition-colors hover:border-[#D4AE5C]/60"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4AE5C]/18 text-[#B08A3A] group-hover:bg-[#D4AE5C] group-hover:text-[#070707] transition-colors">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-wider text-[#524D46]">
                    Call Owner
                  </p>
                  <p className="mt-0.5 text-[16px] font-semibold text-[#181818]">
                    {SITE.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-[#DFD6C5] bg-[#FBF8F2] p-4 transition-colors hover:border-[#1FA855]/50"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1FA855] text-[#F4EEE3] transition-colors group-hover:bg-[#188F46]">
                  <WhatsAppIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-wider text-[#524D46]">
                    WhatsApp
                  </p>
                  <p className="mt-0.5 text-[16px] font-semibold text-[#181818]">
                    Chat Now
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-[#DFD6C5] bg-[#FBF8F2] p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4AE5C]/18 text-[#B08A3A]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-wider text-[#524D46]">
                    Location
                  </p>
                  <p className="mt-0.5 text-[15px] font-semibold text-[#181818] leading-snug">
                    {SITE.addressShort}
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#524D46]">
                    Karnataka • Serving {SITE.serviceArea}
                  </p>
                </div>
              </div>
            </div>

            {/* Single consistent map embed + one clean external button below */}
            <div className="overflow-hidden rounded-2xl border border-[#DFD6C5] bg-[#EBE3D5] shadow-sm">
              <div className="relative h-[230px] w-full">
                <iframe
                  title="Map showing S.L. Builders and Developers on Harapanahalli Rd, Guttur, Harihar"
                  src={SITE.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 map-warm"
                  allowFullScreen={false}
                />
              </div>
              <div className="flex items-center justify-between gap-3 bg-[#FBF8F2] px-4 py-3 border-t border-[#DFD6C5]">
                <span className="text-[13px] font-medium text-[#524D46]">
                  Guttur, Harihar 577601
                </span>
                <a
                  href={SITE.mapExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#8F6E27] hover:text-[#181818] whitespace-nowrap"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Obsidian Dark Enquiry Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl border border-[#D4AE5C]/35 bg-[#0F0F0F] p-6 sm:p-8 text-[#F4EEE3] shadow-xl">
              <h2 className="font-display text-[26px] sm:text-[30px] font-semibold text-[#F4EEE3]">
                Send Enquiry
              </h2>
              <p className="mt-1.5 text-[14px] text-[#F4EEE3]/72">
                Share your plot or building details to send your enquiry directly on WhatsApp.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[12px] font-medium tracking-wide text-[#F4EEE3]/85 mb-1.5"
                  >
                    Your Name <span className="text-[#D4AE5C]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full min-h-[48px] rounded-xl border border-[#D4AE5C]/25 bg-[#1A1A1A] px-4 text-[14px] text-[#F4EEE3] placeholder-[#F4EEE3]/40 transition-colors focus:border-[#D4AE5C] focus:outline-none focus:ring-1 focus:ring-[#D4AE5C]"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-[12px] text-[#E3C57E]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[12px] font-medium tracking-wide text-[#F4EEE3]/85 mb-1.5"
                  >
                    Phone Number <span className="text-[#D4AE5C]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    autoComplete="tel"
                    maxLength={14}
                    placeholder="10-digit mobile number"
                    value={values.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                    className="w-full min-h-[48px] rounded-xl border border-[#D4AE5C]/25 bg-[#1A1A1A] px-4 text-[14px] text-[#F4EEE3] placeholder-[#F4EEE3]/40 transition-colors focus:border-[#D4AE5C] focus:outline-none focus:ring-1 focus:ring-[#D4AE5C]"
                  />
                  {errors.phone && (
                    <p id="contact-phone-error" className="mt-1.5 text-[12px] text-[#E3C57E]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-[12px] font-medium tracking-wide text-[#F4EEE3]/85 mb-1.5"
                  >
                    Project Type
                  </label>
                  <div className="relative">
                    <select
                      id="contact-project-type"
                      value={values.projectType}
                      onChange={(e) => handleChange('projectType', e.target.value)}
                      className="w-full min-h-[48px] appearance-none truncate rounded-xl border border-[#D4AE5C]/25 bg-[#1A1A1A] pl-4 pr-10 text-[14px] text-[#F4EEE3] transition-colors focus:border-[#D4AE5C] focus:outline-none focus:ring-1 focus:ring-[#D4AE5C]"
                    >
                      {SERVICE_DROPDOWN_OPTIONS.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-[#1A1A1A] text-[#F4EEE3]"
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4AE5C]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-location"
                    className="block text-[12px] font-medium tracking-wide text-[#F4EEE3]/85 mb-1.5"
                  >
                    Location <span className="text-[#D4AE5C]">*</span>
                  </label>
                  <input
                    id="contact-location"
                    type="text"
                    required
                    placeholder="e.g., Harihar, Guttur, Davanagere"
                    value={values.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={errors.location ? 'contact-location-error' : undefined}
                    className="w-full min-h-[48px] rounded-xl border border-[#D4AE5C]/25 bg-[#1A1A1A] px-4 text-[14px] text-[#F4EEE3] placeholder-[#F4EEE3]/40 transition-colors focus:border-[#D4AE5C] focus:outline-none focus:ring-1 focus:ring-[#D4AE5C]"
                  />
                  {errors.location && (
                    <p id="contact-location-error" className="mt-1.5 text-[12px] text-[#E3C57E]">
                      {errors.location}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-[12px] font-medium tracking-wide text-[#F4EEE3]/85"
                    >
                      Your Message <span className="text-[#D4AE5C]">*</span>
                    </label>
                    <span className="text-[11px] text-[#F4EEE3]/45">
                      {values.message.length}/500
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    maxLength={500}
                    placeholder="Share plot size, number of floors, or expected start date"
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="w-full rounded-xl border border-[#D4AE5C]/25 bg-[#1A1A1A] px-4 py-3 text-[14px] text-[#F4EEE3] placeholder-[#F4EEE3]/40 transition-colors focus:border-[#D4AE5C] focus:outline-none focus:ring-1 focus:ring-[#D4AE5C] resize-y"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-[12px] text-[#E3C57E]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex w-full min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#D4AE5C] px-6 text-[14px] font-semibold text-[#070707] transition-all duration-200 hover:bg-[#E3C57E] active:scale-[0.99] cursor-pointer"
                >
                  <span>Send Message</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              {submittedUrl && (
                <div className="mt-5 rounded-xl border border-[#D4AE5C]/35 bg-[#1A1A1A] p-4 text-[13px] text-[#F4EEE3]/85">
                  <p className="font-semibold text-[#D4AE5C]">
                    Message ready in WhatsApp
                  </p>
                  <p className="mt-1 text-[#F4EEE3]/75">
                    If WhatsApp did not open automatically, tap below to send your enquiry.
                  </p>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#1FA855] px-4 text-[13px] font-semibold text-[#F4EEE3] hover:bg-[#188F46]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Open WhatsApp</span>
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bottom Skyline Strip */}
      <section className="relative w-full overflow-hidden bg-[#070707] border-t border-[#D4AE5C]/25 py-10 sm:py-12">
        <svg
          aria-hidden="true"
          viewBox="0 0 280 90"
          fill="none"
          className="hidden sm:block pointer-events-none absolute left-0 bottom-0 h-[84px] w-[260px] opacity-35"
        >
          <path
            d="M0 90V52H22V90M22 90V28H48V90M48 90V44H70V90M70 90V16H94V24H106V90M106 90V40H134V90M134 90V58H166V90M166 90V34H192V90M192 90V62H226V90M226 90V48H254V90M0 90H280"
            stroke="#D4AE5C"
            strokeWidth="1.2"
          />
          <path
            d="M30 38H40M30 48H40M30 58H40M78 28H88M78 38H88M78 48H88M78 58H88M174 44H184M174 54H184"
            stroke="#D4AE5C"
            strokeWidth="0.9"
            opacity="0.7"
          />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 280 90"
          fill="none"
          className="hidden sm:block pointer-events-none absolute right-0 bottom-0 h-[84px] w-[260px] opacity-35 -scale-x-100"
        >
          <path
            d="M0 90V52H22V90M22 90V28H48V90M48 90V44H70V90M70 90V16H94V24H106V90M106 90V40H134V90M134 90V58H166V90M166 90V34H192V90M192 90V62H226V90M226 90V48H254V90M0 90H280"
            stroke="#D4AE5C"
            strokeWidth="1.2"
          />
          <path
            d="M30 38H40M30 48H40M30 58H40M78 28H88M78 38H88M78 48H88M78 58H88M174 44H184M174 54H184"
            stroke="#D4AE5C"
            strokeWidth="0.9"
            opacity="0.7"
          />
        </svg>

        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <p
            className="font-display font-semibold text-[#F4EEE3] tracking-wide"
            style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.9rem)' }}
          >
            Together, We Build a Better Tomorrow
          </p>
        </div>
      </section>

      <Toast message={toastMsg} onClose={() => setToastMsg(null)} />
    </div>
  );
}
