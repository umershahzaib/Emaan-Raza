import { motion } from 'framer-motion'

export function Preloader() {
  return (
    <motion.div
      className="loading-screen"
      role="status"
      aria-live="polite"
      aria-label="Preparing Emaan's surprise"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="loading-inner">
        <div className="loading-mark" aria-hidden="true">
          E
        </div>
        <span className="loading-label">Preparing something special</span>
        <div className="loading-track" aria-hidden="true">
          <motion.div
            className="loading-fill"
            initial={{ width: '4%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
    </motion.div>
  )
}
