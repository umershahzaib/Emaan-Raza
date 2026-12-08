import { useEffect, useRef, useState } from 'react'

export function MouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return

    setEnabled(true)
    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight * 0.35
    let currentX = targetX
    let currentY = targetY
    let raf = 0

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX
      targetY = event.clientY
    }

    const render = () => {
      currentX += (targetX - currentX) * 0.055
      currentY += (targetY - currentY) * 0.055
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 300}px, ${currentY - 300}px, 0)`
      }
      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  if (!enabled) return null
  return <div ref={glowRef} className="mouse-glow" aria-hidden="true" />
}
