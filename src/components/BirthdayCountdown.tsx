import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, Heart, PartyPopper, Sparkles } from 'lucide-react'
import { birthdayConfig } from '../config/birthday'
import { useCountdown } from '../hooks/useCountdown'

const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

type CountCardProps = {
  label: string
  value: string
  accent?: boolean
}

function CountCard({ label, value, accent = false }: CountCardProps) {
  const reducedMotion = useReducedMotion()

  return (
    <div
      className={`count-card ${accent ? 'count-card--accent' : ''}`}
      role="group"
      aria-label={`${Number(value)} ${label}`}
    >
      <div className="count-card__value" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={value}
            initial={reducedMotion ? false : { y: 14, opacity: 0, filter: 'blur(4px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={reducedMotion ? undefined : { y: -14, opacity: 0, filter: 'blur(4px)' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="count-card__label">{label}</span>
    </div>
  )
}

export function BirthdayCountdown() {
  const { month, day } = birthdayConfig.birthday
  const countdown = useCountdown({ month, day })
  const monthName = monthNames[month - 1]
  const dateLabel = `${day} ${monthName}`

  return (
    <section className="section countdown" id="countdown" aria-labelledby="countdown-title">
      <div className="shell countdown__grid">
        <div className="countdown__copy">
          <p className="eyebrow">The countdown</p>
          <h2 className="section-heading" id="countdown-title">
            Every second brings us <em>closer.</em>
          </h2>
          <p className="section-copy">
            A tiny reminder that the sweetest day of the year is almost here —
            and it belongs to you.
          </p>
          <p className="countdown__message">
            <Heart size={15} fill="currentColor" aria-hidden="true" />
            Counting down to your special day, {birthdayConfig.name}! 💗
          </p>
          <p className="countdown__timezone">
            Your local time · {countdown.timezone}
          </p>
        </div>

        <div className="countdown-panel glass">
          <div className="countdown-panel__top">
            <span className="countdown-panel__label">
              {countdown.isBirthday ? 'The day is finally here' : 'Until your day'}
            </span>
            <span className="countdown-panel__date">
              {dateLabel} · {countdown.targetYear}
            </span>
          </div>

          {countdown.isBirthday ? (
            <div className="birthday-now" role="status">
              <div className="birthday-now__icon">
                <PartyPopper size={24} aria-hidden="true" />
              </div>
              <h3>It&apos;s your day, {birthdayConfig.name}!</h3>
              <p>
                The countdown is over, the candles are lit and this little world
                is officially celebrating you.
              </p>
              <a className="btn btn--primary btn--small" href="#celebration">
                <Sparkles size={14} aria-hidden="true" />
                Celebrate right now
              </a>
            </div>
          ) : (
            <>
              <div className="countdown-grid" role="timer" aria-label="Birthday countdown">
                <CountCard label="Days" value={countdown.days} />
                <CountCard label="Hours" value={countdown.hours} />
                <CountCard label="Minutes" value={countdown.minutes} accent />
                <CountCard label="Seconds" value={countdown.seconds} accent />
              </div>

              <div className="countdown-panel__bottom">
                <span className="countdown-panel__wish">
                  <CalendarDays
                    size={12}
                    aria-hidden="true"
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }}
                  />
                  A little magic is on its way
                </span>
                <div
                  className="countdown-progress"
                  role="progressbar"
                  aria-label="Progress through the year to Emaan's birthday"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(countdown.progress)}
                >
                  <span style={{ width: `${countdown.progress}%` }} />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
