import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowUp, Heart, RotateCcw, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import type { CSSProperties } from 'react'
import { birthdayConfig } from '../config/birthday'
import { FireworksCanvas } from './FireworksCanvas'

type FinalCelebrationProps = {
  onReplay: () => void
}

const balloons = [
  { left: '7%', top: '20%', color: '#ff4fa3', duration: '14s', delay: '-3s' },
  { left: '16%', top: '62%', color: '#ffb6d5', duration: '17s', delay: '-8s' },
  { left: '28%', top: '13%', color: '#c52c70', duration: '15s', delay: '-5s' },
  { right: '10%', top: '18%', color: '#ff8fc1', duration: '16s', delay: '-2s' },
  { right: '20%', top: '58%', color: '#ff4fa3', duration: '18s', delay: '-11s' },
  { right: '5%', top: '70%', color: '#ffd9e9', duration: '13s', delay: '-7s' },
]

const confetti = Array.from({ length: 20 }, (_, index) => ({
  left: `${(index * 47) % 100}%`,
  color: ['#ff4fa3', '#ffb6d5', '#ffd9e9', '#fff7fb', '#d92d7d'][index % 5],
  duration: `${9 + (index % 7) * 1.6}s`,
  delay: `${-(index % 11) * 1.1}s`,
}))

export function FinalCelebration({ onReplay }: FinalCelebrationProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { amount: 0.28 })
  const reducedMotion = useReducedMotion()

  return (
    <section
      className="finale"
      id="celebration"
      ref={sectionRef}
      aria-labelledby="finale-title"
    >
      <div className="finale__bg" aria-hidden="true" />
      <FireworksCanvas active={inView} />

      {!reducedMotion &&
        balloons.map((balloon, index) => (
          <span
            key={index}
            className="finale__balloon"
            aria-hidden="true"
            style={
              {
                left: balloon.left,
                right: balloon.right,
                top: balloon.top,
                '--balloon': balloon.color,
                '--duration': balloon.duration,
                animationDelay: balloon.delay,
              } as CSSProperties
            }
          />
        ))}

      {!reducedMotion &&
        confetti.map((piece, index) => (
          <span
            key={index}
            className="finale__confetti"
            aria-hidden="true"
            style={
              {
                left: piece.left,
                '--confetti': piece.color,
                '--duration': piece.duration,
                '--delay': piece.delay,
              } as CSSProperties
            }
          />
        ))}

      <div className="finale__content">
        <p className="eyebrow eyebrow--center finale__eyebrow">The whole world celebrates you</p>

        <motion.h2
          className="finale__title"
          id="finale-title"
          aria-label={`Happy Birthday ${birthdayConfig.name}!`}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.13 } } }}
        >
          <motion.span
            className="line pink-text"
            aria-hidden="true"
            variants={{
              hidden: { opacity: 0, y: 36 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            Happy
          </motion.span>
          <motion.span
            className="line outline"
            aria-hidden="true"
            variants={{
              hidden: { opacity: 0, y: 36 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            Birthday
          </motion.span>
          <motion.span
            className="line pink-text"
            aria-hidden="true"
            variants={{
              hidden: { opacity: 0, y: 36 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {birthdayConfig.name}!
          </motion.span>
        </motion.h2>

        <motion.p
          className="finale__subtitle"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          Keep shining, beautiful soul. The world is brighter with your smile. 💗
        </motion.p>

        <motion.div
          className="finale__actions"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <button type="button" className="btn btn--primary" onClick={onReplay}>
            <RotateCcw size={15} aria-hidden="true" />
            Replay the surprise
          </button>
          <a className="btn btn--ghost" href="#letter">
            <Heart size={14} aria-hidden="true" />
            Read your letter again
          </a>
        </motion.div>

        <p className="finale__signature">
          One little world, made entirely for {birthdayConfig.name}.
        </p>

        <div className="finale__footer">
          <Sparkles size={11} aria-hidden="true" />
          14 December · With love, always
          <Sparkles size={11} aria-hidden="true" />
        </div>

        <a className="finale__top" href="#hero" aria-label="Back to the top">
          <ArrowUp size={13} aria-hidden="true" />
          Back to the beginning
        </a>
      </div>
    </section>
  )
}
