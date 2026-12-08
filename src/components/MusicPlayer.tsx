import { AnimatePresence, motion } from 'framer-motion'
import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { birthdayConfig } from '../config/birthday'

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const playerRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [panelOpen, setPanelOpen] = useState(false)
  const [volume, setVolume] = useState(birthdayConfig.music.defaultVolume)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  useEffect(() => {
    if (!panelOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (!playerRef.current?.contains(event.target as Node)) setPanelOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPanelOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [panelOpen])

  const togglePlayback = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
        setPlaying(true)
      } catch {
        setPlaying(false)
        setUnavailable(true)
      }
    } else {
      audio.pause()
      setPlaying(false)
    }
  }

  const volumePercent = `${Math.round(volume * 100)}%`

  return (
    <div className="music-player" ref={playerRef}>
      <audio
        ref={audioRef}
        src={birthdayConfig.music.src}
        preload="metadata"
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setUnavailable(true)}
      />

      <button
        type="button"
        className="music-toggle"
        onClick={togglePlayback}
        aria-label={playing ? 'Pause birthday music' : 'Play birthday music'}
        aria-pressed={playing}
        disabled={unavailable}
      >
        <span className="music-toggle__icon" aria-hidden="true">
          {unavailable ? (
            <VolumeX size={14} />
          ) : playing ? (
            <Pause size={13} fill="currentColor" />
          ) : (
            <Play size={13} fill="currentColor" />
          )}
        </span>
        <span className="music-toggle__text">
          <span className="music-toggle__title">
            {unavailable ? 'Music unavailable' : birthdayConfig.music.title}
          </span>
          <span className="music-toggle__state">
            {unavailable ? 'Check the audio file' : playing ? 'Playing softly' : 'Tap to play'}
          </span>
        </span>
        {playing && (
          <span className="music-equalizer" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        )}
        {!playing && !unavailable && (
          <Music2 size={13} aria-hidden="true" style={{ opacity: 0.45 }} />
        )}
      </button>

      <button
        type="button"
        className="icon-btn music-settings"
        onClick={() => setPanelOpen((open) => !open)}
        aria-label="Music volume settings"
        aria-expanded={panelOpen}
        aria-controls="music-volume-panel"
      >
        <Volume2 size={16} aria-hidden="true" />
      </button>

      <AnimatePresence>
        {panelOpen && (
          <motion.div
            className="music-panel"
            id="music-volume-panel"
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="music-panel__row">
              <span className="music-panel__art" aria-hidden="true">
                <Music2 size={16} />
              </span>
              <div className="music-panel__meta">
                <strong>{birthdayConfig.music.title}</strong>
                <span>{birthdayConfig.music.artist}</span>
              </div>
            </div>

            <label className="music-panel__volume">
              <Volume2 size={13} aria-hidden="true" />
              <span className="sr-only">Music volume</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(event) => setVolume(Number(event.target.value))}
                style={{ '--volume': volumePercent } as CSSProperties}
              />
            </label>
            <p className="music-panel__note">
              Optional and always in your control. Turn it up for the full
              birthday feeling.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
