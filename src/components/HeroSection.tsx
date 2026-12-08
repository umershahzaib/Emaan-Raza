import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Crown,
  Heart,
  Mail,
  Sparkles,
  Star,
} from 'lucide-react'
import { birthdayConfig } from '../config/birthday'

type FloatingHeart = {
  top?: string
  left?: string
  right?: string
  size: number
  delay: string
  opacity: number
}

const floatingHearts: FloatingHeart[] = [
  { top: '19%', left: '4%', size: 12, delay: '0s', opacity: 0.3 },
  { top: '63%', left: '9%', size: 8, delay: '-2.1s', opacity: 0.2 },
  { top: '32%', right: '3%', size: 10, delay: '-1.2s', opacity: 0.24 },
  { top: '72%', right: '12%', size: 14, delay: '-3.4s', opacity: 0.26 },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

export function HeroSection() {
  const reducedMotion = useReducedMotion()

  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <div className="hero__ambient" aria-hidden="true" />

      {floatingHearts.map((heart, index) => (
        <Heart
          key={index}
          className="hero__float-heart"
          aria-hidden="true"
          size={heart.size}
          fill="currentColor"
          strokeWidth={1}
          style={{
            top: heart.top,
            left: heart.left,
            right: heart.right,
            opacity: heart.opacity,
            animationDelay: heart.delay,
          }}
        />
      ))}

      <div className="shell hero__grid">
        <div className="hero__copy">
          <motion.p
            className="eyebrow hero__eyebrow"
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            {birthdayConfig.hero.eyebrow}
          </motion.p>

          <motion.h1
            className="hero__title pink-text"
            id="hero-title"
            aria-label={birthdayConfig.hero.title}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
            }}
          >
            <motion.span
              className="line"
              variants={fadeUp}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              A Little
            </motion.span>
            <motion.span
              className="line"
              variants={fadeUp}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              World of <span className="italic">{birthdayConfig.name}</span>
            </motion.span>
          </motion.h1>

          <motion.p
            className="hero__subtitle"
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.55 }}
          >
            {birthdayConfig.hero.subtitle}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.68 }}
          >
            <a className="btn btn--primary" href="#countdown">
              Step inside
              <ArrowDown size={15} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href="#letter">
              <Mail size={15} aria-hidden="true" />
              Read your letter
            </a>
          </motion.div>

          <motion.div
            className="hero__meta"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            <span>
              <strong>14</strong> December
            </span>
            <span className="hero__meta-line" aria-hidden="true" />
            <span>
              Made with <strong>love</strong>
            </span>
            <span className="hero__meta-line" aria-hidden="true" />
            <span>Just for {birthdayConfig.name}</span>
          </motion.div>
        </div>

        <motion.div
          className="hero__art"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__orbit" aria-hidden="true" />
          <div className="hero__portrait">
            <div className="hero__portrait-inner">
              <span className="hero__portrait-label">A little celebration for</span>
              <span className="hero__monogram pink-text" aria-hidden="true">
                E
              </span>
              <span className="hero__portrait-script">{birthdayConfig.name}</span>
              <span className="hero__portrait-date">14 · 12 · a day to celebrate</span>
            </div>
          </div>

          <motion.div
            className="hero__badge hero__badge--top"
            animate={reducedMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Crown size={13} aria-hidden="true" />
            Birthday girl
          </motion.div>

          <motion.div
            className="hero__badge hero__badge--bottom"
            animate={reducedMotion ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <Heart size={13} aria-hidden="true" fill="currentColor" />
            Made with love
          </motion.div>

          <span className="hero__flower hero__flower--one" aria-hidden="true">
            ✿
          </span>
          <span className="hero__flower hero__flower--two" aria-hidden="true">
            ✧
          </span>

          <Sparkles className="hero__sparkle hero__sparkle--one" aria-hidden="true" size={18} />
          <Star className="hero__sparkle hero__sparkle--two" aria-hidden="true" size={11} />
        </motion.div>
      </div>

      <a className="hero__scroll" href="#countdown" aria-label="Scroll to the countdown">
        <span>Scroll to begin</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>

      <div className="hero__corner" aria-hidden="true">
        <CalendarDays size={14} />
        14.12
      </div>

      <div className="hero__corner hero__corner--right" aria-hidden="true">
        <ArrowRight size={14} />
        A little world for Emaan
      </div>
    </section>
  )
}
