import { useEffect, useRef } from 'react'

type FireworksCanvasProps = {
  active: boolean
}

type Spark = {
  x: number
  y: number
  vx: number
  vy: number
  color: string
  life: number
  maxLife: number
  size: number
}

const palette = ['#ff4fa3', '#ffb6d5', '#ffd9e9', '#fff7fb', '#ff8fc1']

export function FireworksCanvas({ active }: FireworksCanvasProps) {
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
    let width = canvas.clientWidth
    let height = canvas.clientHeight
    const resize = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const sparks: Spark[] = []
    let raf = 0
    let lastSpawn = 0
    let lastTime = performance.now()

    const spawnBurst = () => {
      const x = width * (0.14 + Math.random() * 0.72)
      const y = height * (0.14 + Math.random() * 0.38)
      const count = width < 640 ? 26 : 40
      const color = palette[Math.floor(Math.random() * palette.length)]
      const secondary = palette[Math.floor(Math.random() * palette.length)]

      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.12
        const speed = 45 + Math.random() * 105
        const maxLife = 1.2 + Math.random() * 1.2
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: Math.random() > 0.55 ? color : secondary,
          life: maxLife,
          maxLife,
          size: 1 + Math.random() * 1.8,
        })
      }
    }

    spawnBurst()

    const draw = (now: number) => {
      const delta = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      context.clearRect(0, 0, width, height)
      context.globalCompositeOperation = 'lighter'

      if (now - lastSpawn > 900) {
        spawnBurst()
        lastSpawn = now
      }

      for (let index = sparks.length - 1; index >= 0; index -= 1) {
        const spark = sparks[index]
        spark.life -= delta
        if (spark.life <= 0) {
          sparks.splice(index, 1)
          continue
        }

        spark.vx *= 0.985
        spark.vy = spark.vy * 0.985 + 38 * delta
        spark.x += spark.vx * delta
        spark.y += spark.vy * delta

        const alpha = Math.max(0, spark.life / spark.maxLife)
        context.globalAlpha = alpha
        context.fillStyle = spark.color
        context.beginPath()
        context.arc(spark.x, spark.y, spark.size * alpha + 0.4, 0, Math.PI * 2)
        context.fill()
      }

      context.globalAlpha = 1
      context.globalCompositeOperation = 'source-over'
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

  return <canvas ref={canvasRef} className="finale__canvas" aria-hidden="true" />
}
