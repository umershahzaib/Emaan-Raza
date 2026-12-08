import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { BirthdayCake } from './components/BirthdayCake'
import { BirthdayCountdown } from './components/BirthdayCountdown'
import { BirthdayLetter } from './components/BirthdayLetter'
import { CountdownGate } from './components/CountdownGate'
import { CustomCursor } from './components/CustomCursor'
import { FinalCelebration } from './components/FinalCelebration'
import { FloatingHearts } from './components/FloatingHearts'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { Interlude } from './components/Interlude'
import { IntroScreen } from './components/IntroScreen'
import { MemoriesGallery } from './components/MemoriesGallery'
import { MouseGlow } from './components/MouseGlow'
import { MusicPlayer } from './components/MusicPlayer'
import { Navbar } from './components/Navbar'
import { Preloader } from './components/Preloader'
import { ScrollProgress } from './components/ScrollProgress'
import { birthdayConfig } from './config/birthday'

type Phase = 'loading' | 'gate' | 'intro' | 'main'

const unlockAt = new Date(
  birthdayConfig.birthday.year,
  birthdayConfig.birthday.month - 1,
  birthdayConfig.birthday.day,
  0,
  0,
  0,
  0,
)

/**
 * The surprise stays sealed until the birthday begins (local time).
 * `?preview=1` only works in development so the site can be reviewed safely.
 */
function isUnlocked() {
  if (import.meta.env.DEV) {
    const params = new URLSearchParams(window.location.search)
    if (params.get('preview') === '1') return true
  }
  return Date.now() >= unlockAt.getTime()
}

const marqueeItems = [
  'Happy birthday Emaan',
  '14 December',
  'A little world made with love',
  'Wishes, sparkles & pink skies',
]

function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      {[0, 1].map((track) => (
        <div className="marquee__track" key={track}>
          {marqueeItems.map((item) => (
            <span key={item}>
              {item} <span>✦</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const [phase, setPhase] = useState<Phase>('loading')

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(
      () => setPhase(isUnlocked() ? 'intro' : 'gate'),
      reduced ? 300 : 1650,
    )
    return () => window.clearTimeout(timer)
  }, [])

  const enterWorld = () => {
    setPhase('main')
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }

  const replay = () => {
    setPhase('intro')
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }

  const unlockSurprise = useCallback(() => {
    setPhase((current) => (current === 'gate' ? 'intro' : current))
  }, [])

  return (
    <div className="app-shell">
      <div className="page-glow" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <FloatingHearts active={phase === 'main'} />
      <MouseGlow />
      <CustomCursor />

      <AnimatePresence mode="wait">
        {phase === 'loading' && <Preloader key="loading" />}
        {phase === 'gate' && (
          <CountdownGate key="gate" onUnlock={unlockSurprise} />
        )}
        {phase === 'intro' && (
          <IntroScreen key="intro" onEnter={enterWorld} />
        )}
      </AnimatePresence>

      {phase === 'main' && (
        <>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <Navbar />
          <ScrollProgress />
          <MusicPlayer />

          <motion.main
            id="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroSection />
            <Marquee />
            <BirthdayCountdown />
            <Interlude />
            <MemoriesGallery />
            <BirthdayCake />
            <BirthdayLetter />
            <FinalCelebration onReplay={replay} />
          </motion.main>

          <Footer />
          <p className="site-credit">
            A little digital gift for {birthdayConfig.name} 🎀
          </p>
        </>
      )}
    </div>
  )
}
