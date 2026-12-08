import { Heart, Sparkles } from 'lucide-react'
import { birthdayConfig } from '../config/birthday'
import { Reveal } from './Reveal'

export function Interlude() {
  return (
    <section className="interlude" aria-label="A little thought for Emaan">
      <div className="shell">
        <Reveal>
          <div className="divider">
            <Sparkles size={14} aria-hidden="true" />
            <Heart size={12} fill="currentColor" aria-hidden="true" />
            <Sparkles size={14} aria-hidden="true" />
          </div>
          <p className="interlude__quote">
            Some people don&apos;t just walk into your life — they make it
            <em> softer, brighter, </em>
            and a little more magical.
          </p>
          <p className="interlude__signature">
            a little thought for {birthdayConfig.name}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
