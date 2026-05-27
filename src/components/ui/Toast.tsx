import { motion, AnimatePresence } from 'framer-motion'
import { useUIStore } from '../../store/uiStore'
import { IoCheckmarkCircle, IoCloseCircle, IoInformationCircle, IoClose } from 'react-icons/io5'

const icons = {
  success: <IoCheckmarkCircle className="text-green-500" size={20} />,
  error: <IoCloseCircle className="text-red-500" size={20} />,
  info: <IoInformationCircle className="text-gold" size={20} />,
}

const bgColors = {
  success: 'border-green-500/30',
  error: 'border-red-500/30',
  info: 'border-gold/30',
}

export default function ToastContainer() {
  const { toasts, removeToast } = useUIStore()

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className={`flex items-center gap-3 bg-dark-card border ${bgColors[toast.type]} px-4 py-3 min-w-[280px]`}
          >
            {icons[toast.type]}
            <span className="text-sm text-white flex-1">{toast.message}</span>
            <button onClick={() => removeToast(toast.id)} className="text-dark-muted hover:text-white">
              <IoClose size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
