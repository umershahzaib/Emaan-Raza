import { motion, useReducedMotion } from 'framer-motion'
import { Clock3, Heart, Lock } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import type { CSSProperties } from 'react'
import { birthdayConfig } from '../config/birthday'
import { useCountdown } from '../hooks/useCountdown'

type CountdownGateProps = {
  onUnlock: () => void
}

type Decoration = {
  top?: string
  left?: string
  right?: string
  bottom?: string
  delay: string
}

const sparkles: Decoration[] = [
  { top: '15%', left: '9%', delay: '0s' },
  { top: '26%', right: '12%', delay: '-1.4s' },
  { top: '62%', left: '6%', delay: '-2.2s' },
  { top: '74%', right: '8%', delay: '-0.8s' },
  { top: '44%', right: '4%', delay: '-2.8s' },
  { bottom: '18%', left: '18%', delay: '-1.9s' },
  { top: '10%', right: '28%', delay: '-3.2s' },
  { bottom: '22%', right: '22%', delay: '-2.5s' },
]

const hearts: Array<Decoration & { size: number; opacity: number }> = [
  { top: '21%', left: '14%', size: 13, delay: '-1.1s', opacity: 0.32 },
  { top: '33%', right: '7%', size: 10, delay: '-2.4s', opacity: 0.26 },
  { top: '68%', right: '15%', size: 16, delay: '-0.6s', opacity: 0.3 },
  { top: '78%', left: '10%', size: 9, delay: '-3s', opacity: 0.24 },
]

export function CountdownGate({ onUnlock }: CountdownGateProps) {
  const { year, month, day } = birthdayConfig.birthday
  const countdown = useCountdown({ month, day })
  const reducedMotion = useReducedMotion()

  const unlockAt = useMemo(
    () => new Date(year, month - 1, day, 0, 0, 0, 0),
    [year, month, day],
  )

  useEffect(() => {
    const check = () => {
      if (Date.now() >= unlockAt.getTime()) onUnlock()
    }
    check()
    const timer = window.setInterval(check, 1000)
    return () => window.clearInterval(timer)
  }, [onUnlock, unlockAt])

  const units = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Minutes', value: countdown.minutes },
    { label: 'Seconds', value: countdown.seconds, accent: true },
  ]

  return (
    <motion.main
      className="gate"
      aria-label={`The birthday surprise opens on ${day} December`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.015, filter: 'blur(8px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="gate__aura" aria-hidden="true" />
      <div className="gate__frame" aria-hidden="true" />

      {sparkles.map((sparkle, index) => (
        <span
          key={`spark-${index}`}
          className="gate__spark"
          style={
            {
              top: sparkle.top,
              left: sparkle.left,
              right: sparkle.right,
              bottom: sparkle.bottom,
              animationDelay: sparkle.delay,
            } as CSSProperties
          }
          aria-hidden="true"
        >
          ✦
        </span>
      ))}

      {hearts.map((heart, index) => (
        <Heart
          key={`heart-${index}`}
          className="gate__heart"
          size={heart.size}
          fill="currentColor"
          style={
            {
              top: heart.top,
              left: heart.left,
              right: heart.right,
              bottom: heart.bottom,
              opacity: heart.opacity,
              animationDelay: heart.delay,
            } as CSSProperties
          }
          aria-hidden="true"
        />
      ))}

      <header className="gate__top">
        <span className="gate__brand">
          <span className="gate__mark" aria-hidden="true">
            E
          </span>
          A little world of {birthdayConfig.name}
        </span>
        <span className="gate__lock-pill">
          <Lock size={11} aria-hidden="true" />
          Locked until {day} December
        </span>
      </header>

      <motion.div
        className="gate__center"
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="gate__seal" aria-hidden="true">
          <Lock size={18} />
        </span>

        <p className="eyebrow eyebrow--center">A little surprise is waiting</p>

        <h1 className="gate__title">
          Something <em>lovely</em> is on its way.
        </h1>

        <p className="gate__copy">
          A little world of memories, wishes and birthday magic is being kept
          safe for {birthdayConfig.name}. It opens on her birthday, right at
          midnight.
        </p>

        <div className="gate__countdown" aria-hidden="true">
          {units.map((unit) => (
            <div
              key={unit.label}
              className={`gate__unit ${unit.accent ? 'gate__unit--accent' : ''}`}
            >
              <span className="gate__value">{unit.value}</span>
              <span className="gate__label">{unit.label}</span>
            </div>
          ))}
        </div>

        <div className="gate__meter" aria-hidden="true">
          <span style={{ width: `${countdown.progress}%` }} />
        </div>

        <p className="gate__note">
          <Clock3 size={12} aria-hidden="true" />
          Doors open at midnight · {countdown.timezone}
        </p>

        <p className="sr-only" role="status">
          {countdown.days} days, {countdown.hours} hours and{' '}
          {countdown.minutes} minutes until the surprise opens.
        </p>
      </motion.div>

      <footer className="gate__bottom">
        <span className="gate__date">
          {String(day).padStart(2, '0')} · {String(month).padStart(2, '0')} ·{' '}
          {countdown.targetYear}
        </span>
        <span className="gate__script">see you soon, {birthdayConfig.name}</span>
        <span className="gate__made">Made with love</span>
      </footer>
    </motion.main>
  )
}
