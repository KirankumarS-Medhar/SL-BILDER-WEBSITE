import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export function Toast({ message, onClose }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-24 md:bottom-6 right-4 left-4 sm:left-auto z-50 flex items-center gap-3 rounded-xl border border-[#D4AE5C]/45 bg-[#0F0F0F] px-4 py-3.5 text-[#F4EEE3] shadow-2xl sm:max-w-md"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#D4AE5C]" aria-hidden="true" />
          <p className="text-[13px] sm:text-[14px] leading-snug">{message}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss notification"
            className="ml-auto inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#F4EEE3]/70 hover:bg-[#242424] hover:text-[#F4EEE3]"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
