import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, X } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './SocialIcons';
import { buildWhatsAppUrl, type ProjectItem } from '../config/site';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectLightbox({ project, onClose }: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070707]/88 backdrop-blur-sm p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-[#D4AE5C]/35 bg-[#0F0F0F] text-[#F4EEE3] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="absolute right-3.5 top-3.5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AE5C]/40 bg-[#070707]/85 text-[#F4EEE3] transition-colors hover:bg-[#D4AE5C] hover:text-[#070707]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#141414]">
              <SafeImage
                src={project.image}
                alt={project.alt}
                variant="dark"
                loading="eager"
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover photo-warm-card"
              />
            </div>

            <div className="p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full bg-[#D4AE5C] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#070707]">
                  {project.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[13px] text-[#F4EEE3]/70">
                  <MapPin className="h-3.5 w-3.5 text-[#D4AE5C]" aria-hidden="true" />
                  {project.location}
                </span>
              </div>

              <h3
                id="lightbox-title"
                className="mt-3 font-display text-2xl sm:text-[28px] font-semibold text-[#F4EEE3]"
              >
                {project.title}
              </h3>

              <p className="mt-2 text-[14px] sm:text-[15px] leading-relaxed text-[#F4EEE3]/80">
                {project.summary}
              </p>

              <p className="mt-3 text-[13px] text-[#D4AE5C]">
                Scope: <span className="text-[#F4EEE3]/80">{project.scope}</span>
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello S.L. Builders & Developers, I saw "${project.title}" (${project.category}) on your website and would like to enquire about a similar project.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#1FA855] px-6 text-[14px] font-semibold text-[#F4EEE3] transition-colors hover:bg-[#188F46]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Enquire Similar Project</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#D4AE5C]/35 bg-[#1A1A1A] px-6 text-[14px] font-medium text-[#F4EEE3] transition-colors hover:border-[#D4AE5C] hover:text-[#D4AE5C]"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
