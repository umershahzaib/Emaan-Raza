import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { birthdayConfig } from '../config/birthday'

type IntroScreenProps = {
  onEnter: () => void
}

type FloatingHeart = {
  top?: string
  left?: string
  right?: string
  size: number
  delay: string
  opacity: number
}

type Sparkle = {
  top?: string
  left?: string
  right?: string
  bottom?: string
  delay: string
}

const hearts: FloatingHeart[] = [
  { top: '14%', left: '8%', size: 18, delay: '0s', opacity: 0.5 },
  { top: '22%', right: '10%', size: 12, delay: '-1.2s', opacity: 0.4 },
  { top: '68%', left: '14%', size: 10, delay: '-2.5s', opacity: 0.32 },
  { top: '76%', right: '16%', size: 20, delay: '-0.8s', opacity: 0.42 },
  { top: '48%', left: '3%', size: 8, delay: '-3.2s', opacity: 0.3 },
  { top: '40%', right: '4%', size: 9, delay: '-2s', opacity: 0.26 },
]

const sparkles: Sparkle[] = [
  { top: '18%', left: '20%', delay: '0s' },
  { top: '28%', right: '24%', delay: '-1.4s' },
  { top: '64%', left: '22%', delay: '-2.1s' },
  { top: '72%', right: '20%', delay: '-0.7s' },
  { top: '47%', left: '12%', delay: '-2.8s' },
  { top: '52%', right: '9%', delay: '-1.9s' },
  { top: '12%', left: '42%', delay: '-3.3s' },
  { bottom: '16%', left: '48%', delay: '-2.4s' },
]

export function IntroScreen({ onEnter }: IntroScreenProps) {
  const [opening, setOpening] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const openSurprise = () => {
    if (opening) return
    setOpening(true)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    timerRef.current = window.setTimeout(onEnter, reduced ? 200 : 1350)
  }

  return (
    <motion.section
      className="intro"
      aria-label="A birthday surprise for Emaan"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.025, filter: 'blur(10px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="intro__orb intro__orb--one" aria-hidden="true" />
      <div className="intro__orb intro__orb--two" aria-hidden="true" />
      <div className="intro__frame" aria-hidden="true" />

      {hearts.map((heart, index) => (
        <Heart
          key={index}
          className="intro__heart"
          aria-hidden="true"
          style={{
            top: heart.top,
            left: heart.left,
            right: heart.right,
            width: heart.size,
            height: heart.size,
            opacity: heart.opacity,
            animationDelay: heart.delay,
          }}
          fill="currentColor"
          strokeWidth={1}
        />
      ))}

      {sparkles.map((spark, index) => (
        <span
          key={index}
          className="intro__spark"
          aria-hidden="true"
          style={{
            top: spark.top,
            left: spark.left,
            right: spark.right,
            bottom: spark.bottom,
            animationDelay: spark.delay,
          }}
        />
      ))}

      <motion.div
        className="intro__content"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="intro__date">
          December <span>·</span> Fourteenth
        </div>

        <button
          type="button"
          className={`envelope-scene ${opening ? 'is-opening' : ''}`}
          onClick={openSurprise}
          aria-label="Open Emaan's surprise envelope"
          disabled={opening}
        >
          <span className="envelope" aria-hidden="true">
            <span className="envelope__back" />
            <span className="envelope__letter">
              <span>E</span>
              <small>for Emaan</small>
            </span>
            <span className="envelope__front" />
            <span className="envelope__flap" />
            <span className="envelope__seal">E</span>
            <span
              className="envelope__spark"
              style={{ top: '18%', left: '18%', animationDelay: '-0.6s' }}
            />
            <span
              className="envelope__spark"
              style={{ top: '24%', right: '15%', animationDelay: '-1.9s' }}
            />
          </span>
        </button>

        <h1 className="intro__title pink-text">{birthdayConfig.intro.greeting}</h1>
        <p className="intro__subtitle">{birthdayConfig.intro.subtitle}</p>

        <button
          type="button"
          className="btn btn--primary intro__button"
          onClick={openSurprise}
          disabled={opening}
        >
          <Sparkles size={15} aria-hidden="true" />
          {opening ? 'Opening your little world...' : birthdayConfig.intro.button}
        </button>
      </motion.div>

      <p className="intro__footer">A little world made just for you · 14.12</p>
    </motion.section>
  )
}
