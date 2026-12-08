import { useEffect, useState } from 'react'

export type CountdownState = {
  days: string
  hours: string
  minutes: string
  seconds: string
  total: number
  isBirthday: boolean
  target: Date
  targetYear: number
  progress: number
  timezone: string
}

type BirthdayParts = {
  month: number
  day: number
}

const pad = (value: number) => String(value).padStart(2, '0')

function buildState(month: number, day: number, now: Date): CountdownState {
  const year = now.getFullYear()
  const thisYear = new Date(year, month - 1, day, 0, 0, 0, 0)
  const endOfBirthday = new Date(year, month - 1, day + 1, 0, 0, 0, 0)

  let target: Date
  let isBirthday = false
  let progressStart: Date

  if (now >= thisYear && now < endOfBirthday) {
    target = thisYear
    isBirthday = true
    progressStart = new Date(year - 1, month - 1, day, 0, 0, 0, 0)
  } else if (now < thisYear) {
    target = thisYear
    progressStart = new Date(year - 1, month - 1, day, 0, 0, 0, 0)
  } else {
    target = new Date(year + 1, month - 1, day, 0, 0, 0, 0)
    progressStart = thisYear
  }

  const total = Math.max(0, target.getTime() - now.getTime())
  const span = Math.max(1, target.getTime() - progressStart.getTime())
  const progress = isBirthday ? 100 : Math.min(100, Math.max(0, (1 - total / span) * 100))

  const totalSeconds = Math.floor(total / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return {
    days: pad(days),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
    total,
    isBirthday,
    target,
    targetYear: target.getFullYear(),
    progress,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'your local time',
  }
}

export function useCountdown({ month, day }: BirthdayParts): CountdownState {
  const [state, setState] = useState<CountdownState>(() =>
    buildState(month, day, new Date()),
  )

  useEffect(() => {
    const tick = () => setState(buildState(month, day, new Date()))
    tick()
    const timer = window.setInterval(tick, 1000)
    return () => window.clearInterval(timer)
  }, [month, day])

  return state
}
