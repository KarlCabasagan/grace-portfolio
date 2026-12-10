import type { CSSProperties } from 'react'

interface SparkleSpot {
  top: string
  left: string
  size: number
  delay: string
  opacity?: number
}

interface StarDot {
  top: string
  left: string
  sizeClass: string
  delay: string
  opacity: number
}

const SPARKLES: SparkleSpot[] = [
  { top: '3.6%', left: '4.6%', size: 17, delay: '0s', opacity: 0.94 },
  { top: '7.5%', left: '46.2%', size: 11, delay: '0.7s', opacity: 0.78 },
  { top: '13.5%', left: '2.1%', size: 12, delay: '1.3s', opacity: 0.7 },
  { top: '19.5%', left: '43.4%', size: 10, delay: '1.8s', opacity: 0.68 },
  { top: '26.5%', left: '96.6%', size: 12, delay: '0.4s', opacity: 0.8 },
  { top: '33%', left: '24%', size: 10, delay: '1.1s', opacity: 0.62 },
  { top: '39.5%', left: '34.5%', size: 10, delay: '1.5s', opacity: 0.65 },
  { top: '46%', left: '89.5%', size: 13, delay: '0.8s', opacity: 0.74 },
  { top: '53.5%', left: '2.4%', size: 11, delay: '0.5s', opacity: 0.72 },
  { top: '61.5%', left: '77.5%', size: 16, delay: '1.4s', opacity: 0.94 },
  { top: '67.5%', left: '95.8%', size: 11, delay: '0.9s', opacity: 0.68 },
  { top: '73.5%', left: '1.8%', size: 10, delay: '1.2s', opacity: 0.62 },
  { top: '79.5%', left: '97.1%', size: 11, delay: '1.7s', opacity: 0.7 },
  { top: '85.5%', left: '6.6%', size: 10, delay: '0.2s', opacity: 0.58 },
  { top: '91.2%', left: '70.4%', size: 12, delay: '1.1s', opacity: 0.74 },
  { top: '95.4%', left: '82.5%', size: 11, delay: '0.6s', opacity: 0.7 },
]

const STAR_DOTS: StarDot[] = [
  { top: '5.5%', left: '16%', sizeClass: 'h-[2px] w-[2px]', delay: '0.2s', opacity: 0.7 },
  { top: '10.2%', left: '37%', sizeClass: 'h-[2.5px] w-[2.5px]', delay: '1.4s', opacity: 0.62 },
  { top: '16.8%', left: '11%', sizeClass: 'h-[2px] w-[2px]', delay: '2.1s', opacity: 0.56 },
  { top: '21.4%', left: '52%', sizeClass: 'h-[2px] w-[2px]', delay: '0.8s', opacity: 0.66 },
  { top: '23.2%', left: '8%', sizeClass: 'h-[2.5px] w-[2.5px]', delay: '1.7s', opacity: 0.72 },
  { top: '27.8%', left: '41%', sizeClass: 'h-[2px] w-[2px]', delay: '2.6s', opacity: 0.58 },
  { top: '34.5%', left: '88%', sizeClass: 'h-[2px] w-[2px]', delay: '0.5s', opacity: 0.64 },
  { top: '41.2%', left: '12%', sizeClass: 'h-[2.5px] w-[2.5px]', delay: '1.9s', opacity: 0.62 },
  { top: '47.5%', left: '61%', sizeClass: 'h-[2px] w-[2px]', delay: '3.0s', opacity: 0.55 },
  { top: '52.2%', left: '92%', sizeClass: 'h-[2px] w-[2px]', delay: '1.1s', opacity: 0.64 },
  { top: '57.6%', left: '32%', sizeClass: 'h-[2px] w-[2px]', delay: '2.4s', opacity: 0.52 },
  { top: '63.4%', left: '72%', sizeClass: 'h-[2.5px] w-[2.5px]', delay: '0.7s', opacity: 0.78 },
  { top: '65.8%', left: '84%', sizeClass: 'h-[2px] w-[2px]', delay: '1.6s', opacity: 0.68 },
  { top: '69.2%', left: '14%', sizeClass: 'h-[2px] w-[2px]', delay: '2.8s', opacity: 0.55 },
  { top: '75.8%', left: '49%', sizeClass: 'h-[2px] w-[2px]', delay: '0.4s', opacity: 0.58 },
  { top: '81.6%', left: '19%', sizeClass: 'h-[2.5px] w-[2.5px]', delay: '2.2s', opacity: 0.62 },
  { top: '84.4%', left: '83%', sizeClass: 'h-[2px] w-[2px]', delay: '1.3s', opacity: 0.65 },
  { top: '87.5%', left: '36%', sizeClass: 'h-[2px] w-[2px]', delay: '2.9s', opacity: 0.6 },
  { top: '89.6%', left: '63%', sizeClass: 'h-[2.5px] w-[2.5px]', delay: '0.9s', opacity: 0.74 },
  { top: '92.4%', left: '26%', sizeClass: 'h-[2px] w-[2px]', delay: '1.8s', opacity: 0.58 },
  { top: '93.8%', left: '76%', sizeClass: 'h-[2px] w-[2px]', delay: '0.3s', opacity: 0.78 },
  { top: '95.8%', left: '14%', sizeClass: 'h-[2px] w-[2px]', delay: '2.5s', opacity: 0.65 },
  { top: '96.6%', left: '54%', sizeClass: 'h-[2px] w-[2px]', delay: '1.5s', opacity: 0.62 },
  { top: '97.4%', left: '91%', sizeClass: 'h-[2.5px] w-[2.5px]', delay: '0.6s', opacity: 0.8 },
]

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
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

      {/* Crisp pinpoint star dots */}
      {STAR_DOTS.map((dot, idx) => (
        <span
          key={`star-dot-${idx}`}
          className={`absolute rounded-full bg-[var(--star-color)] anim-star-twinkle ${dot.sizeClass}`}
          style={{
            top: dot.top,
            left: dot.left,
            animationDelay: dot.delay,
            opacity: dot.opacity,
          }}
        />
      ))}

      {/* Crisp 4-point sparkles */}
      {SPARKLES.map((s, idx) => {
        const style: CSSProperties = {
          top: s.top,
          left: s.left,
          animationDelay: s.delay,
          opacity: s.opacity ?? 0.8,
        }
        return (
          <svg
            key={`sparkle-${idx}`}
            width={s.size}
            height={s.size}
            viewBox="0 0 24 24"
            className="absolute anim-sparkle text-[var(--star-color)] drop-shadow-[0_0_6px_rgba(226,196,255,0.85)]"
            style={style}
          >
            <path
              d="M12 1.5L14.3 9.7L22.5 12L14.3 14.3L12 22.5L9.7 14.3L1.5 12L9.7 9.7Z"
              fill="currentColor"
            />
          </svg>
        )
      })}
    </div>
  )
}
