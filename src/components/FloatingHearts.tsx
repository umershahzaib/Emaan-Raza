import { useEffect, useRef } from 'react'

type FloatingHeartsProps = {
  active: boolean
}

type HeartParticle = {
  x: number
  y: number
  size: number
  speed: number
  drift: number
  phase: number
  opacity: number
  kind: 'heart' | 'sparkle'
}

export function FloatingHearts({ active }: FloatingHeartsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!active || reducedMotion) {
      context.clearRect(0, 0, canvas.width, canvas.height)
      return
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = window.innerWidth
    let height = window.innerHeight

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const lowPower =
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
      width < 640
    const count = lowPower ? 12 : 22
    const particles: HeartParticle[] = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 4 + Math.random() * 11,
      speed: 8 + Math.random() * 18,
      drift: 4 + Math.random() * 12,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.05 + Math.random() * 0.13,
      kind: index % 4 === 0 ? 'sparkle' : 'heart',
    }))

    let raf = 0
    let lastTime = performance.now()
    let elapsed = 0

    const drawHeart = (x: number, y: number, size: number, opacity: number) => {
      context.save()
      context.translate(x, y)
      context.scale(size / 10, size / 10)
      context.globalAlpha = opacity
      context.fillStyle = '#ffb6d5'
      context.beginPath()
      context.moveTo(0, 3.2)
      context.bezierCurveTo(-6, -1.8, -4.6, -8.6, 0, -4.8)
      context.bezierCurveTo(4.6, -8.6, 6, -1.8, 0, 3.2)
      context.closePath()
      context.fill()
      context.restore()
    }

    const draw = (now: number) => {
      const delta = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      elapsed += delta

      if (!document.hidden) {
        context.clearRect(0, 0, width, height)
        particles.forEach((particle) => {
          particle.y -= particle.speed * delta
          particle.x += Math.sin(elapsed * 0.6 + particle.phase) * particle.drift * delta

          if (particle.y < -30) {
            particle.y = height + 20
            particle.x = Math.random() * width
          }
          if (particle.x < -20) particle.x = width + 20
          if (particle.x > width + 20) particle.x = -20

          if (particle.kind === 'heart') {
            drawHeart(particle.x, particle.y, particle.size, particle.opacity)
          } else {
            const twinkle = 0.55 + Math.sin(elapsed * 2 + particle.phase) * 0.45
            context.globalAlpha = particle.opacity * twinkle * 2
            context.fillStyle = '#fff7fb'
            context.beginPath()
            context.arc(particle.x, particle.y, 1.2, 0, Math.PI * 2)
            context.fill()
            context.globalAlpha = 1
          }
        })
      }

      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      context.clearRect(0, 0, canvas.width, canvas.height)
    }
  }, [active])

  return <canvas ref={canvasRef} className="floating-hearts" aria-hidden="true" />
}
