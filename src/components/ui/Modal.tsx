import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useUIStore } from '../../store/uiStore'
import { IoClose } from 'react-icons/io5'

export default function Modal() {
  const { modalOpen, modalContent, closeModal } = useUIStore()

  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [modalOpen])

  return (
    <AnimatePresence>
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={closeModal}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-dark-card border border-dark-border p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto z-10"
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-dark-muted hover:text-white transition-colors"
            >
              <IoClose size={24} />
            </button>
            {modalContent}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
