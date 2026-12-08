import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const rippleLayerRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return

    setEnabled(true)
    document.body.classList.add('custom-cursor-on')

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let raf = 0
    let visible = false

    const render = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }
      raf = requestAnimationFrame(render)
    }

    const onPointerMove = (event: PointerEvent) => {
      mouseX = event.clientX
      mouseY = event.clientY
      if (!visible) {
        visible = true
        if (cursorRef.current) cursorRef.current.style.opacity = '1'
      }
      const target = event.target as HTMLElement | null
      const isInteractive = Boolean(
        target?.closest('a, button, input, label, [role="button"], [data-cursor]'),
      )
      cursorRef.current?.classList.toggle('is-hovering', isInteractive)
    }

    const onPointerLeave = () => {
      visible = false
      if (cursorRef.current) cursorRef.current.style.opacity = '0'
    }

    const onPointerDown = (event: PointerEvent) => {
      const layer = rippleLayerRef.current
      if (!layer) return
      for (let i = 0; i < 2; i += 1) {
        const ripple = document.createElement('span')
        ripple.className = 'cursor-ripple'
        ripple.style.left = `${event.clientX}px`
        ripple.style.top = `${event.clientY}px`
        ripple.style.animationDelay = `${i * 0.12}s`
        layer.appendChild(ripple)
        window.setTimeout(() => ripple.remove(), 1000)
      }
    }

    raf = requestAnimationFrame(render)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown)
    document.documentElement.addEventListener('pointerleave', onPointerLeave)

    return () => {
      cancelAnimationFrame(raf)
      document.body.classList.remove('custom-cursor-on')
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div ref={cursorRef} className="custom-cursor" style={{ opacity: 0 }} aria-hidden="true">
        <div ref={ringRef} className="custom-cursor__ring" />
        <div ref={dotRef} className="custom-cursor__dot" />
      </div>
      <div ref={rippleLayerRef} className="cursor-ripples" aria-hidden="true" />
    </>
  )
}
