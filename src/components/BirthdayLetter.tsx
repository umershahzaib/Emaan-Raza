import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MailOpen, MousePointer2, Sparkles, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { birthdayConfig } from '../config/birthday'
import { useTypewriter } from '../hooks/useTypewriter'

export function BirthdayLetter() {
  const [isOpen, setIsOpen] = useState(false)
  const [isOpening, setIsOpening] = useState(false)
  const timerRef = useRef<number | null>(null)
  const reducedMotion = useReducedMotion()
  const { visibleText, isDone } = useTypewriter(
    birthdayConfig.letter.message,
    isOpen,
    12,
  )

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const openLetter = () => {
    if (isOpen || isOpening) return
    setIsOpening(true)
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 520
    timerRef.current = window.setTimeout(() => {
      setIsOpen(true)
      setIsOpening(false)
    }, delay)
  }

  const closeLetter = () => {
    setIsOpen(false)
    setIsOpening(false)
  }

  return (
    <section className="section letter-section" id="letter" aria-labelledby="letter-title">
      <div className="shell">
        <div className="letter__head">
          <p className="eyebrow eyebrow--center">From me to you</p>
          <h2 className="section-heading" id="letter-title">
            A Little Note <em>for You</em> 💌
          </h2>
          <p className="section-copy">
            No big speech. Just a few words, sealed with love and sent straight
            to your little corner of the world.
          </p>
        </div>

        <div className="letter__stage">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                className="letter__closed"
                key="closed"
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  className={`letter-envelope ${isOpening ? 'is-opening' : ''}`}
                  onClick={openLetter}
                  aria-label="Open Emaan's birthday letter"
                  aria-expanded={isOpen}
                >
                  <span className="letter-envelope__back" aria-hidden="true" />
                  <span className="letter-envelope__paper" aria-hidden="true" />
                  <span className="letter-envelope__front" aria-hidden="true" />
                  <span className="letter-envelope__flap" aria-hidden="true" />
                  <span className="letter-envelope__seal" aria-hidden="true">
                    E
                  </span>
                </button>
                <button
                  type="button"
                  className="letter__open-hint"
                  onClick={openLetter}
                  aria-label="Open the birthday letter"
                >
                  <MailOpen size={13} aria-hidden="true" />
                  {isOpening ? 'Opening...' : 'Click to open your letter'}
                </button>
                <p className="letter__note">
                  A little note, just for you. Take your time. 🎀
                </p>
              </motion.div>
            ) : (
              <motion.div
                className="letter-paper"
                key="open"
                initial={reducedMotion ? false : { opacity: 0, y: 24, rotate: -1.5, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.97 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  className="letter-paper__close"
                  onClick={closeLetter}
                  aria-label="Close the birthday letter"
                >
                  <X size={15} aria-hidden="true" />
                </button>

                <div className="letter-paper__top">
                  <span>A little note, sealed with love</span>
                  <span>14 · 12</span>
                </div>

                <h3 className="letter-paper__greeting">{birthdayConfig.letter.greeting}</h3>

                <p
                  className={`letter-paper__body ${isDone ? 'is-done' : ''}`}
                  aria-hidden="true"
                >
                  {visibleText}
                </p>
                <p className="sr-only">{birthdayConfig.letter.message}</p>

                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: isDone ? 1 : 0, y: isDone ? 0 : 10 }}
                  transition={{ duration: 0.5 }}
                >
                  <p className="letter-paper__signoff">{birthdayConfig.letter.signOff}</p>
                  <p className="letter-paper__signature">
                    {birthdayConfig.letter.signature}
                  </p>
                </motion.div>

                <span className="letter-paper__flower" aria-hidden="true">
                  ✿
                </span>
                <Sparkles className="letter-paper__sparkle" aria-hidden="true" size={15} />
                <MousePointer2 className="letter-paper__pointer" aria-hidden="true" size={12} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
