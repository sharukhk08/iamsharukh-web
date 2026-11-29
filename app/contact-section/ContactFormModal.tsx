import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { monaSans } from '../fonts/monaSans'
import EnquiryForm from './EnquiryForm'

interface ContactFormModalProps {
  isOpen: boolean
  onClose: () => void
  // Service value from a service page link, e.g. "react-native-app-development"
  initialService?: string
}

// The form itself lives in EnquiryForm, shared with the /contact page. It is
// mounted fresh each time the modal opens, so it always starts clean.
const ContactFormModal: React.FC<ContactFormModalProps> = ({
  isOpen,
  onClose,
  initialService,
}) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex w-full items-start justify-center bg-primary/75 p-3 backdrop-blur-sm sm:p-4 sm:pt-20"
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-title"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative max-h-[calc(100dvh-24px)] w-full max-w-lg overflow-auto rounded-3xl border border-fg/10 bg-secondary p-5 text-fg shadow-2xl sm:max-h-[calc(100dvh-96px)] sm:p-7"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-fg/15 text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <X size={20} />
          </button>
          <h2 id="contact-title" className={`${monaSans.className} mb-4 pr-12 text-[26px] font-medium leading-tight tracking-tight md:text-[30px]`}>
            Let&apos;s Work Together
          </h2>
          <EnquiryForm initialService={initialService} onClose={onClose} />
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
)

export default ContactFormModal
