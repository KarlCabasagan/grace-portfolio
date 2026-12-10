import { memo, useEffect, useRef } from 'react'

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
}

export const AmbientBackdrop = memo(function AmbientBackdrop({ paused = false }: AmbientBackdropProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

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
    let starColor =
      getComputedStyle(document.documentElement).getPropertyValue('--star-color').trim() ||
      '#f0e2ff'

    const syncCanvasSize = () => {
      vw = window.innerWidth
      vh = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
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

    const renderFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, vw, vh)
      ctx.fillStyle = starColor

      const scrollY = window.scrollY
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
      const tick = (now: number) => {
        renderFrame(now)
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

    const themeObserver = new MutationObserver(() => {
      starColor =
        getComputedStyle(document.documentElement).getPropertyValue('--star-color').trim() ||
        '#f0e2ff'
      if (reducedMotionQuery.matches && !paused) {
        renderFrame(0)
      }
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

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
      stopLoop()
      resizeObserver?.disconnect()
      themeObserver.disconnect()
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
      <svg
        viewBox="0 0 1440 3600"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id="grad-pocket-hero" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: 'var(--silk-lilac-glow)' }} stopOpacity="0.62" />
            <stop offset="40%" style={{ stopColor: 'var(--silk-sheen-mid)' }} stopOpacity="0.34" />
            <stop offset="72%" style={{ stopColor: 'var(--silk-sheen-mid)' }} stopOpacity="0.1" />
            <stop offset="100%" style={{ stopColor: 'var(--silk-sheen-mid)' }} stopOpacity="0" />
          </radialGradient>

          <radialGradient id="grad-pocket-projects" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: 'var(--silk-lilac-glow)' }} stopOpacity="0.18" />
            <stop offset="40%" style={{ stopColor: 'var(--silk-lilac-glow)' }} stopOpacity="0.1" />
            <stop offset="72%" style={{ stopColor: 'var(--silk-lilac-glow)' }} stopOpacity="0.03" />
            <stop offset="100%" style={{ stopColor: 'var(--silk-lilac-glow)' }} stopOpacity="0" />
          </radialGradient>

          <radialGradient id="grad-pocket-interests" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: 'var(--silk-lilac-glow)' }} stopOpacity="0.32" />
            <stop offset="40%" style={{ stopColor: 'var(--silk-lilac-glow)' }} stopOpacity="0.18" />
            <stop offset="72%" style={{ stopColor: 'var(--silk-lilac-glow)' }} stopOpacity="0.05" />
            <stop offset="100%" style={{ stopColor: 'var(--silk-lilac-glow)' }} stopOpacity="0" />
          </radialGradient>

          <linearGradient id="grad-left-curtain" x1="0" y1="0.2" x2="1" y2="0.8">
            <stop offset="0%" style={{ stopColor: 'var(--silk-curtain)' }} stopOpacity="0.55" />
            <stop offset="45%" style={{ stopColor: 'var(--silk-curtain)' }} stopOpacity="0.26" />
            <stop offset="78%" style={{ stopColor: 'var(--silk-curtain)' }} stopOpacity="0.07" />
            <stop offset="100%" style={{ stopColor: 'var(--silk-curtain)' }} stopOpacity="0" />
          </linearGradient>

          <linearGradient id="grad-top-right-silk" x1="1" y1="0" x2="0.2" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--silk-sheen-dark)' }} stopOpacity="0.62" />
            <stop offset="42%" style={{ stopColor: 'var(--silk-sheen-dark)' }} stopOpacity="0.3" />
            <stop offset="76%" style={{ stopColor: 'var(--silk-sheen-dark)' }} stopOpacity="0.08" />
            <stop offset="100%" style={{ stopColor: 'var(--silk-sheen-dark)' }} stopOpacity="0" />
          </linearGradient>

          <linearGradient id="grad-hero-wave-up" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" style={{ stopColor: 'var(--silk-sheen-bright)' }} stopOpacity="0.78" />
            <stop offset="28%" style={{ stopColor: 'var(--silk-sheen-mid)' }} stopOpacity="0.52" />
            <stop offset="62%" style={{ stopColor: 'var(--silk-sheen-dark)' }} stopOpacity="0.24" />
            <stop offset="100%" style={{ stopColor: 'var(--silk-sheen-dark)' }} stopOpacity="0" />
          </linearGradient>

          <linearGradient id="grad-hero-wave-left" x1="0" y1="0.7" x2="1" y2="0.2">
            <stop offset="0%" style={{ stopColor: 'var(--silk-lilac-glow)' }} stopOpacity="0.78" />
            <stop offset="48%" style={{ stopColor: 'var(--silk-sheen-mid)' }} stopOpacity="0.48" />
            <stop offset="100%" style={{ stopColor: 'var(--silk-sheen-mid)' }} stopOpacity="0" />
          </linearGradient>

          <linearGradient id="grad-valley-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--silk-valley)' }} stopOpacity="0.94" />
            <stop offset="45%" style={{ stopColor: 'var(--silk-valley-deep)' }} stopOpacity="0.55" />
            <stop offset="100%" style={{ stopColor: 'var(--silk-valley-deep)' }} stopOpacity="0" />
          </linearGradient>

          <linearGradient id="grad-mid-wave-up" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" style={{ stopColor: 'var(--silk-sheen-mid)' }} stopOpacity="0.42" />
            <stop offset="45%" style={{ stopColor: 'var(--silk-sheen-dark)' }} stopOpacity="0.18" />
            <stop offset="100%" style={{ stopColor: 'var(--silk-sheen-dark)' }} stopOpacity="0" />
          </linearGradient>

          <linearGradient id="grad-interests-wave" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" style={{ stopColor: 'var(--silk-lilac-glow)' }} stopOpacity="0.62" />
            <stop offset="38%" style={{ stopColor: 'var(--silk-sheen-mid)' }} stopOpacity="0.34" />
            <stop offset="75%" style={{ stopColor: 'var(--silk-sheen-dark)' }} stopOpacity="0.12" />
            <stop offset="100%" style={{ stopColor: 'var(--silk-sheen-dark)' }} stopOpacity="0" />
          </linearGradient>

          <linearGradient id="grad-connect-satin" x1="0" y1="0.8" x2="1" y2="0.2">
            <stop offset="0%" style={{ stopColor: 'var(--silk-sheen-mid)' }} stopOpacity="0.42" />
            <stop offset="60%" style={{ stopColor: 'var(--silk-sheen-dark)' }} stopOpacity="0.26" />
            <stop offset="100%" style={{ stopColor: 'var(--silk-sheen-dark)' }} stopOpacity="0" />
          </linearGradient>

          <linearGradient id="grad-bottom-right-crest" x1="1" y1="1" x2="0.2" y2="0.1">
            <stop offset="0%" style={{ stopColor: 'var(--silk-crest-bright)' }} stopOpacity="0.86" />
            <stop offset="36%" style={{ stopColor: 'var(--silk-lilac-glow)' }} stopOpacity="0.58" />
            <stop offset="72%" style={{ stopColor: 'var(--silk-sheen-mid)' }} stopOpacity="0.28" />
            <stop offset="100%" style={{ stopColor: 'var(--silk-sheen-mid)' }} stopOpacity="0" />
          </linearGradient>

          <linearGradient id="grad-bottom-left-curl" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" style={{ stopColor: 'var(--silk-sheen-bright)' }} stopOpacity="0.5" />
            <stop offset="55%" style={{ stopColor: 'var(--silk-sheen-dark)' }} stopOpacity="0.22" />
            <stop offset="100%" style={{ stopColor: 'var(--silk-sheen-dark)' }} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Hero Left Satin Curtain Fold (softly feathered so mobile text has zero seam) */}
        <path
          d="M-40,-40 L310,-40 C265,155 190,295 255,455 C295,560 225,665 150,745 L-40,745 Z"
          fill="url(#grad-left-curtain)"
        />

        {/* 2. Top-Right Sweeping Silk Veil (softly feathered) */}
        <path
          d="M780,-40 L1480,-40 L1480,350 C1330,280 1180,225 1015,175 C900,140 830,75 780,-40 Z"
          fill="url(#grad-top-right-silk)"
        />

        {/* 3. Hero -> About Me Signature Double-Ribbon Silk Wave */}
        <path
          d="M0,515 L1440,555 L1440,735 C1290,752 1120,732 865,772 C550,822 260,820 0,742 Z"
          fill="url(#grad-hero-wave-up)"
        />
        <ellipse
          cx="110"
          cy="755"
          rx="370"
          ry="145"
          fill="url(#grad-pocket-hero)"
          className="anim-silk-sheen"
        />
        <path
          d="M0,690 C240,782 540,792 865,752 C1130,720 1310,740 1440,722 L1440,755 C1280,775 1100,755 865,786 C540,830 250,832 0,762 Z"
          fill="url(#grad-hero-wave-left)"
          opacity="0.72"
        />
        <path
          d="M0,744 C260,822 550,824 865,774 C1120,734 1290,754 1440,737 L1440,940 L0,940 Z"
          fill="url(#grad-valley-fade)"
        />
        <path
          d="M0,742 C260,820 550,822 865,772 C1120,732 1290,752 1440,735"
          fill="none"
          vectorEffect="non-scaling-stroke"
          className="anim-silk-sheen"
          style={{ stroke: 'var(--silk-rim-halo)' }}
          strokeWidth="8"
          strokeOpacity="0.14"
        />
        <path
          d="M0,742 C260,820 550,822 865,772 C1120,732 1290,752 1440,735"
          fill="none"
          vectorEffect="non-scaling-stroke"
          className="anim-silk-sheen"
          style={{ stroke: 'var(--silk-rim-halo)' }}
          strokeWidth="4"
          strokeOpacity="0.26"
        />
        <path
          d="M0,742 C260,820 550,822 865,772 C1120,732 1290,752 1440,735"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--silk-rim-stroke)' }}
          strokeWidth="1.5"
          strokeOpacity="0.78"
        />

        {/* 4. About Me -> Skills Silk Fold */}
        <path
          d="M0,1220 L1440,1220 L1440,1372 C1335,1346 1195,1334 975,1362 C620,1408 305,1318 0,1368 Z"
          fill="url(#grad-mid-wave-up)"
          opacity="0.72"
        />
        <path
          d="M0,1370 C305,1320 620,1410 975,1364 C1195,1336 1335,1348 1440,1374 L1440,1520 L0,1520 Z"
          fill="url(#grad-valley-fade)"
        />
        <path
          d="M0,1368 C305,1318 620,1408 975,1362 C1195,1334 1335,1346 1440,1372"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--silk-rim-halo)' }}
          strokeWidth="8"
          strokeOpacity="0.14"
        />
        <path
          d="M0,1368 C305,1318 620,1408 975,1362 C1195,1334 1335,1346 1440,1372"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--silk-rim-halo)' }}
          strokeWidth="4"
          strokeOpacity="0.26"
        />
        <path
          d="M0,1368 C305,1318 620,1408 975,1362 C1195,1334 1335,1346 1440,1372"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--silk-rim-stroke)' }}
          strokeWidth="1.2"
          strokeOpacity="0.48"
        />

        {/* 5. Skills -> Projects Silk Fold */}
        <path
          d="M0,1885 L1440,1885 L1440,2042 C1340,2008 1205,1982 985,2020 C640,2078 290,1990 0,2036 Z"
          fill="url(#grad-mid-wave-up)"
          opacity="0.82"
        />
        <path
          d="M0,2038 C290,1992 640,2080 985,2022 C1205,1984 1340,2010 1440,2044 L1440,2185 L0,2185 Z"
          fill="url(#grad-valley-fade)"
        />
        <path
          d="M0,2036 C290,1990 640,2078 985,2020 C1205,1982 1340,2008 1440,2042"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--silk-rim-halo)' }}
          strokeWidth="8"
          strokeOpacity="0.14"
        />
        <path
          d="M0,2036 C290,1990 640,2078 985,2020 C1205,1982 1340,2008 1440,2042"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--silk-rim-halo)' }}
          strokeWidth="4"
          strokeOpacity="0.26"
        />
        <path
          d="M0,2036 C290,1990 640,2078 985,2020 C1205,1982 1340,2008 1440,2042"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--silk-rim-stroke)' }}
          strokeWidth="1.25"
          strokeOpacity="0.52"
        />

        {/* 6. Projects Subtle Ethereal Wisp + Projects -> Interests Silk Fold */}
        <ellipse
          cx="990"
          cy="2335"
          rx="260"
          ry="170"
          fill="url(#grad-pocket-projects)"
          className="anim-silk-sheen"
        />
        <path
          d="M0,2500 L1440,2500 L1440,2654 C1355,2620 1230,2588 1030,2624 C680,2686 320,2602 0,2656 Z"
          fill="url(#grad-mid-wave-up)"
          opacity="0.88"
        />
        <path
          d="M0,2658 C320,2604 680,2688 1030,2626 C1230,2590 1355,2622 1440,2656 L1440,2805 L0,2805 Z"
          fill="url(#grad-valley-fade)"
        />
        <path
          d="M0,2656 C320,2602 680,2686 1030,2624 C1230,2588 1355,2620 1440,2654"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--silk-rim-halo)' }}
          strokeWidth="8"
          strokeOpacity="0.14"
        />
        <path
          d="M0,2656 C320,2602 680,2686 1030,2624 C1230,2588 1355,2620 1440,2654"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--silk-rim-halo)' }}
          strokeWidth="4"
          strokeOpacity="0.26"
        />
        <path
          d="M0,2656 C320,2602 680,2686 1030,2624 C1230,2588 1355,2620 1440,2654"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--silk-rim-stroke)' }}
          strokeWidth="1.3"
          strokeOpacity="0.56"
        />

        {/* 7. Interests Bottom-Left Creamy Lavender Silk Wave -> Let's Connect */}
        <ellipse
          cx="80"
          cy="3135"
          rx="460"
          ry="145"
          fill="url(#grad-pocket-interests)"
          className="anim-silk-sheen"
        />
        <path
          d="M0,3010 L1440,3010 L1440,3138 C1370,3104 1265,3076 1080,3116 C720,3192 340,3076 0,3136 Z"
          fill="url(#grad-interests-wave)"
          opacity="0.85"
        />
        <path
          d="M0,3138 C340,3078 720,3194 1080,3118 C1265,3078 1370,3106 1440,3140 L1440,3310 L0,3310 Z"
          fill="url(#grad-valley-fade)"
          opacity="0.85"
        />
        <path
          d="M0,3136 C340,3076 720,3192 1080,3116 C1265,3076 1370,3104 1440,3138"
          fill="none"
          vectorEffect="non-scaling-stroke"
          className="anim-silk-sheen"
          style={{ stroke: 'var(--silk-rim-halo)' }}
          strokeWidth="8"
          strokeOpacity="0.14"
        />
        <path
          d="M0,3136 C340,3076 720,3192 1080,3116 C1265,3076 1370,3104 1440,3138"
          fill="none"
          vectorEffect="non-scaling-stroke"
          className="anim-silk-sheen"
          style={{ stroke: 'var(--silk-rim-halo)' }}
          strokeWidth="4"
          strokeOpacity="0.26"
        />
        <path
          d="M0,3136 C340,3076 720,3192 1080,3116 C1265,3076 1370,3104 1440,3138"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--silk-rim-stroke)' }}
          strokeWidth="1.4"
          strokeOpacity="0.68"
        />

        {/* 8. Let's Connect Diagonal Satin Ribbon + Bottom-Left Curl + Bottom-Right Creamy Lilac Crest */}
        <path
          d="M0,3520 C360,3425 780,3495 1440,3310 L1440,3600 L0,3600 Z"
          fill="url(#grad-connect-satin)"
        />
        <path
          d="M0,3485 C185,3515 355,3565 540,3600 L0,3600 Z"
          fill="url(#grad-bottom-left-curl)"
        />
        <path
          d="M0,3485 C185,3515 355,3565 540,3600"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--silk-rim-stroke)' }}
          strokeWidth="1.1"
          strokeOpacity="0.48"
        />
        <path
          d="M640,3600 C920,3555 1190,3455 1440,3390 L1440,3600 Z"
          fill="url(#grad-bottom-right-crest)"
          opacity="0.38"
        />
        <path
          d="M810,3600 C1020,3578 1220,3488 1440,3442 L1440,3600 Z"
          fill="url(#grad-bottom-right-crest)"
          opacity="0.88"
          className="anim-silk-sheen"
        />
        <path
          d="M810,3600 C1020,3578 1220,3488 1440,3442"
          fill="none"
          vectorEffect="non-scaling-stroke"
          className="anim-silk-sheen"
          style={{ stroke: 'var(--silk-rim-halo)' }}
          strokeWidth="8"
          strokeOpacity="0.14"
        />
        <path
          d="M810,3600 C1020,3578 1220,3488 1440,3442"
          fill="none"
          vectorEffect="non-scaling-stroke"
          className="anim-silk-sheen"
          style={{ stroke: 'var(--silk-rim-halo)' }}
          strokeWidth="4"
          strokeOpacity="0.26"
        />
        <path
          d="M810,3600 C1020,3578 1220,3488 1440,3442"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--silk-rim-stroke)' }}
          strokeWidth="1.4"
          strokeOpacity="0.72"
        />
      </svg>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full"
      />
    </div>
  )
})
