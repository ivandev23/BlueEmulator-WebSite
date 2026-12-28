import { useEffect, useRef } from 'react'

interface SnowflakeParticle {
  x: number
  y: number
  size: number
  speedY: number
  driftX: number
  phase: number
  phaseSpeed: number
  rotation: number
  rotationSpeed: number
  opacity: number
  crystalline: boolean
}

function createCrystalSprite(size: number): HTMLCanvasElement {
  const sprite = document.createElement('canvas')
  sprite.width = size
  sprite.height = size
  const sctx = sprite.getContext('2d')
  if (!sctx) {
    return sprite
  }

  const center = size / 2
  const radius = size * 0.38
  const tipOffset = radius * 0.58
  const barb = radius * 0.28

  sctx.translate(center, center)
  sctx.strokeStyle = '#bfeaff'
  sctx.lineWidth = Math.max(1.2, size * 0.055)
  sctx.lineCap = 'round'

  for (let arm = 0; arm < 6; arm += 1) {
    const angle = (arm * Math.PI) / 3
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)

    sctx.beginPath()
    sctx.moveTo(0, 0)
    sctx.lineTo(cos * radius, sin * radius)

    const bx = cos * tipOffset
    const by = sin * tipOffset
    const leftAngle = angle + Math.PI / 4
    const rightAngle = angle - Math.PI / 4

    sctx.moveTo(bx, by)
    sctx.lineTo(bx + Math.cos(leftAngle) * barb, by + Math.sin(leftAngle) * barb)
    sctx.moveTo(bx, by)
    sctx.lineTo(bx + Math.cos(rightAngle) * barb, by + Math.sin(rightAngle) * barb)
    sctx.stroke()
  }

  return sprite
}

function createDotSprite(size: number): HTMLCanvasElement {
  const sprite = document.createElement('canvas')
  sprite.width = size
  sprite.height = size
  const sctx = sprite.getContext('2d')
  if (!sctx) {
    return sprite
  }

  const center = size / 2
  const grad = sctx.createRadialGradient(center, center, 0, center, center, center)
  grad.addColorStop(0, 'rgba(191, 234, 255, 1)')
  grad.addColorStop(0.6, 'rgba(191, 234, 255, 0.75)')
  grad.addColorStop(1, 'rgba(191, 234, 255, 0)')

  sctx.fillStyle = grad
  sctx.fillRect(0, 0, size, size)
  return sprite
}

function createParticle(width: number, height: number, scatterY: boolean): SnowflakeParticle {
  const crystalline = Math.random() < 0.34
  return {
    x: Math.random() * Math.max(width, 1),
    y: scatterY ? Math.random() * Math.max(height, 1) : -18 - Math.random() * 36,
    size: crystalline ? 11 + Math.random() * 7 : 4 + Math.random() * 4,
    speedY: crystalline ? 22 + Math.random() * 20 : 15 + Math.random() * 18,
    driftX: (Math.random() - 0.5) * 12,
    phase: Math.random() * Math.PI * 2,
    phaseSpeed: 0.45 + Math.random() * 0.8,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.4,
    opacity: crystalline ? 0.28 + Math.random() * 0.32 : 0.2 + Math.random() * 0.35,
    crystalline,
  }
}

export function HeroSnowfall() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      return
    }
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) {
      return
    }

    const crystalSprite = createCrystalSprite(32)
    const dotSprite = createDotSprite(12)
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    let width = 0
    let height = 0
    let particles: SnowflakeParticle[] = []
    let frameId = 0
    let isVisible = true
    let lastTime = performance.now()

    const syncCanvasSize = () => {
      const parent = canvas.parentElement
      if (!parent) {
        return
      }
      const rect = parent.getBoundingClientRect()
      const nextWidth = Math.max(1, Math.floor(rect.width))
      const nextHeight = Math.max(1, Math.floor(rect.height))
      const isMobile = nextWidth <= 760

      // Evita reiniciar partículas en móviles cuando solo cambia levemente la barra de direcciones
      if (isMobile && width === nextWidth && height > 0 && Math.abs(nextHeight - height) < 110) {
        return
      }

      const shouldReseed = particles.length === 0 || Math.abs(nextWidth - width) > 4 || !isMobile
      width = nextWidth
      height = nextHeight

      canvas.width = width
      canvas.height = height

      if (shouldReseed) {
        const targetCount = isMobile
          ? Math.min(16, Math.max(10, Math.round((width * height) / 36000)))
          : Math.min(34, Math.max(16, Math.round((width * height) / 42000)))
        particles = Array.from({ length: targetCount }, () => createParticle(width, height, true))
      }
    }

    const drawParticles = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]
        ctx.globalAlpha = p.opacity
        if (p.crystalline) {
          const half = p.size * 0.5
          const cos = Math.cos(p.rotation)
          const sin = Math.sin(p.rotation)
          ctx.setTransform(cos, sin, -sin, cos, p.x, p.y)
          ctx.drawImage(crystalSprite, -half, -half, p.size, p.size)
        } else {
          const half = p.size * 0.5
          ctx.setTransform(1, 0, 0, 1, 0, 0)
          ctx.drawImage(dotSprite, p.x - half, p.y - half, p.size, p.size)
        }
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.globalAlpha = 1
    }

    const stopLoop = () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      }
    }

    const tick = (now: number) => {
      frameId = 0
      if (!isVisible || document.hidden || reducedMotionQuery.matches) {
        return
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]
        p.phase += p.phaseSpeed * dt
        p.y += p.speedY * dt
        p.x += (p.driftX + Math.sin(p.phase) * 8) * dt
        p.rotation += p.rotationSpeed * dt

        if (p.y > height + 20 || p.x < -24 || p.x > width + 24) {
          particles[i] = createParticle(width, height, false)
        }
      }

      drawParticles()
      frameId = window.requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (frameId === 0 && isVisible && !document.hidden && !reducedMotionQuery.matches) {
        lastTime = performance.now()
        frameId = window.requestAnimationFrame(tick)
      }
    }

    syncCanvasSize()
    drawParticles()

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasSize()
      drawParticles()
    })
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement)
    }

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0]
              isVisible = entry ? entry.isIntersecting : true
              if (isVisible) {
                startLoop()
              } else {
                stopLoop()
              }
            },
            { threshold: 0 },
          )
        : null

    if (intersectionObserver) {
      intersectionObserver.observe(canvas)
    } else {
      startLoop()
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop()
      } else {
        startLoop()
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      stopLoop()
      resizeObserver.disconnect()
      intersectionObserver?.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-snowfall" aria-hidden="true" />
}
