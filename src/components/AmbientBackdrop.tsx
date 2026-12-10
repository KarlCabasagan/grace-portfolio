import { memo, useEffect, useRef } from 'react'
import type { ThemeMode } from '../data/portfolio'

interface SparkleSpot {
  topPct: number
  leftPct: number
  size: number
  delaySec: number
  opacity: number
}

interface StarDot {
  topPct: number
  leftPct: number
  radius: number
  delaySec: number
  opacity: number
}

const SPARKLES: SparkleSpot[] = [
  { topPct: 0.036, leftPct: 0.046, size: 17, delaySec: 0, opacity: 0.94 },
  { topPct: 0.075, leftPct: 0.462, size: 11, delaySec: 0.7, opacity: 0.78 },
  { topPct: 0.135, leftPct: 0.021, size: 12, delaySec: 1.3, opacity: 0.7 },
  { topPct: 0.195, leftPct: 0.434, size: 10, delaySec: 1.8, opacity: 0.68 },
  { topPct: 0.265, leftPct: 0.966, size: 12, delaySec: 0.4, opacity: 0.8 },
  { topPct: 0.33, leftPct: 0.24, size: 10, delaySec: 1.1, opacity: 0.62 },
  { topPct: 0.395, leftPct: 0.345, size: 10, delaySec: 1.5, opacity: 0.65 },
  { topPct: 0.46, leftPct: 0.895, size: 13, delaySec: 0.8, opacity: 0.74 },
  { topPct: 0.535, leftPct: 0.024, size: 11, delaySec: 0.5, opacity: 0.72 },
  { topPct: 0.615, leftPct: 0.775, size: 16, delaySec: 1.4, opacity: 0.94 },
  { topPct: 0.675, leftPct: 0.958, size: 11, delaySec: 0.9, opacity: 0.68 },
  { topPct: 0.735, leftPct: 0.018, size: 10, delaySec: 1.2, opacity: 0.62 },
  { topPct: 0.795, leftPct: 0.971, size: 11, delaySec: 1.7, opacity: 0.7 },
  { topPct: 0.855, leftPct: 0.066, size: 10, delaySec: 0.2, opacity: 0.58 },
  { topPct: 0.912, leftPct: 0.704, size: 12, delaySec: 1.1, opacity: 0.74 },
  { topPct: 0.954, leftPct: 0.825, size: 11, delaySec: 0.6, opacity: 0.7 },
]

const STAR_DOTS: StarDot[] = [
  { topPct: 0.055, leftPct: 0.16, radius: 1, delaySec: 0.2, opacity: 0.7 },
  { topPct: 0.102, leftPct: 0.37, radius: 1.25, delaySec: 1.4, opacity: 0.62 },
  { topPct: 0.168, leftPct: 0.11, radius: 1, delaySec: 2.1, opacity: 0.56 },
  { topPct: 0.214, leftPct: 0.52, radius: 1, delaySec: 0.8, opacity: 0.66 },
  { topPct: 0.232, leftPct: 0.08, radius: 1.25, delaySec: 1.7, opacity: 0.72 },
  { topPct: 0.278, leftPct: 0.41, radius: 1, delaySec: 2.6, opacity: 0.58 },
  { topPct: 0.345, leftPct: 0.88, radius: 1, delaySec: 0.5, opacity: 0.64 },
  { topPct: 0.412, leftPct: 0.12, radius: 1.25, delaySec: 1.9, opacity: 0.62 },
  { topPct: 0.475, leftPct: 0.61, radius: 1, delaySec: 3.0, opacity: 0.55 },
  { topPct: 0.522, leftPct: 0.92, radius: 1, delaySec: 1.1, opacity: 0.64 },
  { topPct: 0.576, leftPct: 0.32, radius: 1, delaySec: 2.4, opacity: 0.52 },
  { topPct: 0.634, leftPct: 0.72, radius: 1.25, delaySec: 0.7, opacity: 0.78 },
  { topPct: 0.658, leftPct: 0.84, radius: 1, delaySec: 1.6, opacity: 0.68 },
  { topPct: 0.692, leftPct: 0.14, radius: 1, delaySec: 2.8, opacity: 0.55 },
  { topPct: 0.758, leftPct: 0.49, radius: 1, delaySec: 0.4, opacity: 0.58 },
  { topPct: 0.816, leftPct: 0.19, radius: 1.25, delaySec: 2.2, opacity: 0.62 },
  { topPct: 0.844, leftPct: 0.83, radius: 1, delaySec: 1.3, opacity: 0.65 },
  { topPct: 0.875, leftPct: 0.36, radius: 1, delaySec: 2.9, opacity: 0.6 },
  { topPct: 0.896, leftPct: 0.63, radius: 1.25, delaySec: 0.9, opacity: 0.74 },
  { topPct: 0.924, leftPct: 0.26, radius: 1, delaySec: 1.8, opacity: 0.58 },
  { topPct: 0.938, leftPct: 0.76, radius: 1, delaySec: 0.3, opacity: 0.78 },
  { topPct: 0.958, leftPct: 0.14, radius: 1, delaySec: 2.5, opacity: 0.65 },
  { topPct: 0.966, leftPct: 0.54, radius: 1, delaySec: 1.5, opacity: 0.62 },
  { topPct: 0.974, leftPct: 0.91, radius: 1.25, delaySec: 0.6, opacity: 0.8 },
]

function drawFourPointStar(ctx: CanvasRenderingContext2D, radius: number) {
  const inner = radius * 0.22
  ctx.beginPath()
  ctx.moveTo(0, -radius)
  ctx.lineTo(inner, -inner)
  ctx.lineTo(radius, 0)
  ctx.lineTo(inner, inner)
  ctx.lineTo(0, radius)
  ctx.lineTo(-inner, inner)
  ctx.lineTo(-radius, 0)
  ctx.lineTo(-inner, -inner)
  ctx.closePath()
  ctx.fill()
}

interface AmbientBackdropProps {
  paused?: boolean
  theme: ThemeMode
}

export const AmbientBackdrop = memo(function AmbientBackdrop({
  paused = false,
  theme,
}: AmbientBackdropProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const themeRef = useRef<ThemeMode>(theme)
  const themeDirtyRef = useRef(false)
  const renderStaticRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    themeRef.current = theme
    themeDirtyRef.current = true
    renderStaticRef.current?.()
  }, [theme])

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let vw = window.innerWidth
    let vh = window.innerHeight
    let containerHeight = container.offsetHeight || 3600
    let containerTop = container.getBoundingClientRect().top + window.scrollY

    const syncCanvasSize = () => {
      vw = window.innerWidth
      vh = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.max(1, Math.floor(vw * dpr))
      canvas.height = Math.max(1, Math.floor(vh * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const syncContainerMetrics = () => {
      containerHeight = container.offsetHeight || 3600
      containerTop = container.getBoundingClientRect().top + window.scrollY
    }

    syncCanvasSize()
    syncContainerMetrics()

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let rafId: number | null = null
    let lastScrollY = window.scrollY
    let lastDrawTime = -Infinity

    const renderFrame = (timeMs: number) => {
      const scrollY = window.scrollY
      lastScrollY = scrollY
      lastDrawTime = timeMs
      themeDirtyRef.current = false

      ctx.clearRect(0, 0, vw, vh)
      ctx.fillStyle = themeRef.current === 'pastel' ? '#7c3aed' : '#f0e2ff'

      const tSec = timeMs * 0.001
      const reduced = reducedMotionQuery.matches

      for (const dot of STAR_DOTS) {
        const screenY = containerTop + dot.topPct * containerHeight - scrollY
        if (screenY < -12 || screenY > vh + 12) continue
        const screenX = dot.leftPct * vw

        if (reduced) {
          ctx.globalAlpha = dot.opacity * 0.72
          ctx.beginPath()
          ctx.arc(screenX, screenY, dot.radius, 0, Math.PI * 2)
          ctx.fill()
        } else {
          const wave = (1 - Math.cos(((tSec + dot.delaySec) / 4.2) * Math.PI * 2)) * 0.5
          const scale = 0.88 + wave * 0.22
          ctx.globalAlpha = dot.opacity * (0.32 + wave * 0.6)
          ctx.beginPath()
          ctx.arc(screenX, screenY, dot.radius * scale, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      for (const s of SPARKLES) {
        const screenY = containerTop + s.topPct * containerHeight - scrollY
        if (screenY < -36 || screenY > vh + 36) continue
        const screenX = s.leftPct * vw

        const wave = reduced
          ? 0.65
          : (1 - Math.cos(((tSec + s.delaySec) / 3.2) * Math.PI * 2)) * 0.5
        const scale = reduced ? 1 : 0.84 + wave * 0.32
        const rotRad = reduced ? 0 : (wave * 10 * Math.PI) / 180
        const alpha = s.opacity * (reduced ? 0.85 : 0.42 + wave * 0.58)
        const r = s.size * 0.44 * scale

        ctx.save()
        ctx.translate(screenX, screenY)
        ctx.rotate(rotRad)
        ctx.globalAlpha = alpha * 0.26
        drawFourPointStar(ctx, r * 1.38)
        ctx.globalAlpha = alpha
        drawFourPointStar(ctx, r)
        ctx.restore()
      }

      ctx.globalAlpha = 1
    }

    renderStaticRef.current = () => {
      if (reducedMotionQuery.matches && !paused) {
        renderFrame(0)
      }
    }

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const startOrRender = () => {
      stopLoop()
      if (paused || document.hidden) return
      if (reducedMotionQuery.matches) {
        renderFrame(0)
        return
      }
      lastDrawTime = -Infinity
      const tick = (now: number) => {
        if (
          window.scrollY !== lastScrollY ||
          themeDirtyRef.current ||
          now - lastDrawTime >= 33
        ) {
          renderFrame(now)
        }
        rafId = window.requestAnimationFrame(tick)
      }
      rafId = window.requestAnimationFrame(tick)
    }

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            syncContainerMetrics()
            if (reducedMotionQuery.matches && !paused) {
              renderFrame(0)
            }
          })
        : null
    resizeObserver?.observe(container)

    const handleResize = () => {
      syncCanvasSize()
      syncContainerMetrics()
      if (reducedMotionQuery.matches && !paused) {
        renderFrame(0)
      }
    }

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop()
      } else {
        startOrRender()
      }
    }

    const handleReducedMotion = () => {
      startOrRender()
    }

    const handleScrollForReduced = () => {
      if (reducedMotionQuery.matches && !paused && !document.hidden) {
        renderFrame(0)
      }
    }

    window.addEventListener('resize', handleResize, { passive: true })
    window.addEventListener('scroll', handleScrollForReduced, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)
    reducedMotionQuery.addEventListener('change', handleReducedMotion)

    startOrRender()

    return () => {
      renderStaticRef.current = null
      stopLoop()
      resizeObserver?.disconnect()
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScrollForReduced)
      document.removeEventListener('visibilitychange', handleVisibility)
      reducedMotionQuery.removeEventListener('change', handleReducedMotion)
    }
  }, [paused])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-anim-paused={paused ? 'true' : undefined}
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0"
    >
      <img
        src="/assets/backdrops/silk-dark.webp"
        alt=""
        width={1200}
        height={3000}
        decoding="async"
        className={`absolute inset-0 h-full w-full transition-opacity duration-200 ease-out ${
          theme === 'dark' ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <img
        src="/assets/backdrops/silk-pastel.webp"
        alt=""
        width={1200}
        height={3000}
        decoding="async"
        className={`absolute inset-0 h-full w-full transition-opacity duration-200 ease-out ${
          theme === 'pastel' ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Lightweight GPU-composited breathing silk sheen pockets */}
      <div
        className="anim-silk-sheen absolute rounded-full"
        style={{
          top: '20.5%',
          left: '-6%',
          width: '38%',
          height: '8%',
          background:
            'radial-gradient(ellipse at center, rgba(198, 151, 243, 0.22) 0%, transparent 72%)',
        }}
      />
      <div
        className="anim-silk-sheen absolute rounded-full"
        style={{
          top: '64.5%',
          left: '58%',
          width: '28%',
          height: '9%',
          animationDelay: '2.5s',
          background:
            'radial-gradient(ellipse at center, rgba(176, 120, 244, 0.16) 0%, transparent 72%)',
        }}
      />
      <div
        className="anim-silk-sheen absolute rounded-full"
        style={{
          top: '86%',
          left: '-8%',
          width: '44%',
          height: '8%',
          animationDelay: '5s',
          background:
            'radial-gradient(ellipse at center, rgba(198, 151, 243, 0.18) 0%, transparent 72%)',
        }}
      />

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full"
      />
    </div>
  )
})
