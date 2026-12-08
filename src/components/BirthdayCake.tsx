import { motion, useReducedMotion } from 'framer-motion'
import { Flame, RotateCcw, Sparkles, Wind } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { birthdayConfig } from '../config/birthday'
import { ConfettiOverlay } from './ConfettiOverlay'

export function BirthdayCake() {
  const [blown, setBlown] = useState(false)
  const [confettiActive, setConfettiActive] = useState(false)
  const [burstKey, setBurstKey] = useState(0)
  const [status, setStatus] = useState('Three candles, one wish. Ready when you are.')
  const timerRef = useRef<number | null>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const blowOut = () => {
    setBlown(true)
    setStatus(`Your wish is on its way, ${birthdayConfig.name}. ✨`)
    setBurstKey((key) => key + 1)
    setConfettiActive(true)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setConfettiActive(false), 6000)
  }

  const relight = () => {
    setBlown(false)
    setConfettiActive(false)
    setStatus('Candles lit again. One more wish, just in case. 💗')
  }

  return (
    <section className="section cake-section" id="cake" aria-labelledby="cake-title">
      <ConfettiOverlay key={burstKey} active={confettiActive} />

      <div className="shell cake__grid">
        <div className="cake__copy">
          <p className="eyebrow">A little tradition</p>
          <h2 className="section-heading" id="cake-title">
            Make a Wish, <em>{birthdayConfig.name}!</em> 🎂
          </h2>
          <p className="section-copy">
            Three little candles, one beautiful wish, and a whole lot of
            birthday magic. This one is entirely yours.
          </p>

          <div className="cake__hint">
            <Sparkles size={16} aria-hidden="true" />
            <span>Close your eyes, make a wish and click!</span>
          </div>

          <div className="cake__actions">
            {!blown ? (
              <motion.button
                type="button"
                className="btn btn--primary"
                onClick={blowOut}
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              >
                <Wind size={16} aria-hidden="true" />
                Blow out the candles
              </motion.button>
            ) : (
              <motion.button
                type="button"
                className="btn btn--primary"
                onClick={relight}
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              >
                <RotateCcw size={15} aria-hidden="true" />
                Light them again
              </motion.button>
            )}
            <span className="cake__status" role="status" aria-live="polite">
              {status}
            </span>
          </div>
        </div>

        <div className="cake-stage">
          <div className="cake-stage__halo" aria-hidden="true" />
          <span className="cake-stage__spark cake-stage__spark--1" aria-hidden="true" />
          <span className="cake-stage__spark cake-stage__spark--2" aria-hidden="true" />
          <span className="cake-stage__spark cake-stage__spark--3" aria-hidden="true" />

          <div
            className="cake-scene"
            role="img"
            aria-label={
              blown
                ? 'A three tier pink birthday cake with the candles blown out'
                : 'A three tier pink birthday cake with three lit candles'
            }
          >
            <div className="cake__table" aria-hidden="true" />
            <motion.div
              className={`cake ${blown ? 'is-blown' : 'is-lit'}`}
              animate={
                reducedMotion
                  ? undefined
                  : { rotate: [-1, 0.4, -1], transition: { duration: 7, repeat: Infinity, ease: 'easeInOut' } }
              }
              aria-hidden="true"
            >
              <div className="cake__plate" />
              <div className="cake__tier cake__tier--bottom" />
              <div className="cake__tier cake__tier--middle" />
              <div className="cake__tier cake__tier--top" />

              <span className="cake__drip cake__drip--1" />
              <span className="cake__drip cake__drip--2" />
              <span className="cake__drip cake__drip--3" />
              <span className="cake__sprinkle cake__sprinkle--1" />
              <span className="cake__sprinkle cake__sprinkle--2" />
              <span className="cake__sprinkle cake__sprinkle--3" />
              <span className="cake__sprinkle cake__sprinkle--4" />
              <span className="cake__sprinkle cake__sprinkle--5" />

              <div className="cake__candles">
                {[1, 2, 3].map((candle) => (
                  <span key={candle} className={`candle candle--${candle}`}>
                    <span className="candle__wick" />
                    <span className="candle__flame" />
                    <span className="candle__smoke" />
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          <span className="cake-stage__caption">
            {blown ? 'One wish, sent with love' : 'Three candles, all for you'}
          </span>
          <span className="cake-stage__note">made of pink sugar &amp; little dreams</span>
          <Flame className="cake-stage__flame-icon" aria-hidden="true" size={14} />
        </div>
      </div>
    </section>
  )
}
