import { useEffect, useMemo, useState } from 'react'

export function useTypewriter(text: string, active: boolean, speed = 17) {
  const characters = useMemo(() => Array.from(text), [text])
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    if (!active) {
      setVisibleCount(0)
      return
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      setVisibleCount(characters.length)
      return
    }

    setVisibleCount(0)
    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setVisibleCount(index)
      if (index >= characters.length) window.clearInterval(timer)
    }, speed)

    return () => window.clearInterval(timer)
  }, [active, characters, speed])

  return {
    visibleText: characters.slice(0, visibleCount).join(''),
    isDone: visibleCount >= characters.length,
  }
}
