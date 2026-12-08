import { useEffect, useRef } from 'react'

type ConfettiOverlayProps = {
  active: boolean
}

type ConfettiPiece = {
  x: number
  y: number
  vx: number
  vy: number
  rotation: number
  rotationSpeed: number
  width: number
  height: number
  color: string
  shape: 'rect' | 'circle'
  life: number
}

const colors = ['#ff4fa3', '#ffb6d5', '#ffd9e9', '#fff7fb', '#ff8fc1', '#d92d7d']

export function ConfettiOverlay({ active }: ConfettiOverlayProps) {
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
    const width = window.innerWidth
    const height = window.innerHeight
    canvas.width = width * dpr
    canvas.height = height * dpr
    context.setTransform(dpr, 0, 0, dpr, 0, 0)

    const count = width < 640 ? 90 : 150
    const originX = width / 2
    const originY = height * 0.54
    const pieces: ConfettiPiece[] = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2
      const speed = 4 + Math.random() * 13
      return {
        x: originX + (Math.random() - 0.5) * 30,
        y: originY + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.24,
        width: 4 + Math.random() * 6,
        height: 7 + Math.random() * 10,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: Math.random() > 0.76 ? 'circle' : 'rect',
        life: 1,
      }
    })

    let frame = 0
    let raf = 0
    const startedAt = performance.now()

    const draw = (now: number) => {
      const elapsed = now - startedAt
      context.clearRect(0, 0, width, height)

      pieces.forEach((piece) => {
        piece.vy += 0.18
        piece.vx *= 0.992
        piece.x += piece.vx
        piece.y += piece.vy
        piece.rotation += piece.rotationSpeed
        piece.life = Math.max(0, 1 - Math.max(0, elapsed - 2600) / 2800)

        context.save()
        context.globalAlpha = piece.life
        context.translate(piece.x, piece.y)
        context.rotate(piece.rotation)
        context.fillStyle = piece.color
        if (piece.shape === 'circle') {
          context.beginPath()
          context.arc(0, 0, piece.width / 2, 0, Math.PI * 2)
          context.fill()
        } else {
          context.fillRect(-piece.width / 2, -piece.height / 2, piece.width, piece.height)
        }
        context.restore()
      })

      frame += 1
      if (elapsed < 5800 && frame > 0) {
        raf = requestAnimationFrame(draw)
      } else {
        context.clearRect(0, 0, width, height)
      }
    }

    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      context.clearRect(0, 0, width, height)
    }
  }, [active])

  return <canvas ref={canvasRef} className="confetti-canvas" aria-hidden="true" />
}
