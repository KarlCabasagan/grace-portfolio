import type { CSSProperties } from 'react'

interface SparkleSpot {
  top: string
  left: string
  size: number
  delay: string
  opacity?: number
}

const SPARKLES: SparkleSpot[] = [
  { top: '5%', left: '5%', size: 17, delay: '0s', opacity: 0.9 },
  { top: '8%', left: '46.5%', size: 11, delay: '0.7s', opacity: 0.72 },
  { top: '14%', left: '2.2%', size: 12, delay: '1.3s', opacity: 0.65 },
  { top: '25%', left: '43.5%', size: 10, delay: '1.8s', opacity: 0.65 },
  { top: '31%', left: '96.8%', size: 12, delay: '0.4s', opacity: 0.78 },
  { top: '39%', left: '34%', size: 10, delay: '1.1s', opacity: 0.58 },
  { top: '54%', left: '2.2%', size: 11, delay: '0.5s', opacity: 0.68 },
  { top: '62%', left: '77.5%', size: 16, delay: '1.4s', opacity: 0.92 },
  { top: '72%', left: '1.6%', size: 10, delay: '0.9s', opacity: 0.58 },
  { top: '78%', left: '97%', size: 11, delay: '1.7s', opacity: 0.68 },
  { top: '86%', left: '6.5%', size: 10, delay: '0.2s', opacity: 0.52 },
  { top: '93%', left: '70%', size: 11, delay: '1.2s', opacity: 0.65 },
]

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0"
    >
      {/* Atmospheric radial violet aurora blooms */}
      <div
        className="absolute -top-24 -left-24 h-[560px] w-[560px] rounded-full blur-[125px]"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-[50px] right-[3%] h-[540px] w-[540px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 72%)' }}
      />
      <div
        className="absolute top-[32%] left-[42%] h-[460px] w-[580px] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 72%)' }}
      />
      <div
        className="absolute top-[58%] right-[2%] h-[420px] w-[480px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 72%)' }}
      />
      <div
        className="absolute bottom-[3%] right-[6%] h-[420px] w-[560px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 72%)' }}
      />

      {/* Full-height silk wave ribbons calibrated to airy multi-screen cadence */}
      <svg
        viewBox="0 0 1440 3600"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full anim-wave-breathe"
      >
        <path
          d="M0,130 C320,38 620,190 960,126 C1180,84 1340,122 1440,68 L1440,0 L0,0 Z"
          style={{ fill: 'var(--wave-fill-2)' }}
        />

        {/* Hero -> About Me signature glowing diagonal silk wave */}
        <path
          d="M0,760 C300,690 585,698 910,775 C1160,835 1325,805 1440,750 L1440,1080 C1120,1145 800,1045 470,1095 C245,1128 100,1100 0,1055 Z"
          style={{ fill: 'var(--wave-fill-1)' }}
        />
        <path
          d="M0,760 C300,690 585,698 910,775 C1160,835 1325,805 1440,750"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--wave-stroke)' }}
          strokeWidth="2.4"
        />

        {/* About -> Skills silk fold */}
        <path
          d="M0,1380 C310,1325 680,1415 1030,1360 C1240,1328 1350,1345 1440,1385 L1440,1720 C1110,1765 760,1675 410,1720 C210,1745 90,1735 0,1700 Z"
          style={{ fill: 'var(--wave-fill-2)' }}
        />
        <path
          d="M0,1380 C310,1325 680,1415 1030,1360 C1240,1328 1350,1345 1440,1385"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--wave-stroke-soft)' }}
          strokeWidth="1.8"
        />

        {/* Skills -> Projects sweeping ribbon */}
        <path
          d="M0,2040 C280,1995 620,2085 970,2020 C1190,1982 1330,2012 1440,2060 L1440,2440 C1120,2498 760,2388 420,2438 C200,2470 85,2455 0,2415 Z"
          style={{ fill: 'var(--wave-fill-2)' }}
        />
        <path
          d="M0,2040 C280,1995 620,2085 970,2020 C1190,1982 1330,2012 1440,2060"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--wave-stroke-soft)' }}
          strokeWidth="1.7"
        />

        {/* Projects -> Interests ribbon */}
        <path
          d="M0,2660 C320,2605 690,2685 1040,2625 C1235,2592 1360,2620 1440,2660 L1440,3020 C1140,3075 780,2988 430,3042 C220,3072 90,3050 0,3010 Z"
          style={{ fill: 'var(--wave-fill-2)' }}
        />
        <path
          d="M0,2660 C320,2605 690,2685 1040,2625 C1235,2592 1360,2620 1440,2660"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--wave-stroke-soft)' }}
          strokeWidth="1.6"
        />

        {/* Interests -> Connect final silk curve */}
        <path
          d="M0,3140 C360,3080 720,3188 1080,3112 C1260,3074 1370,3106 1440,3140 L1440,3600 L0,3600 Z"
          style={{ fill: 'var(--wave-fill-3)' }}
        />
        <path
          d="M0,3140 C360,3080 720,3188 1080,3112 C1260,3074 1370,3106 1440,3140"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--wave-stroke)' }}
          strokeWidth="2.1"
        />
      </svg>

      {/* Twinkling 4-point sparkles */}
      {SPARKLES.map((s, idx) => {
        const style: CSSProperties = {
          top: s.top,
          left: s.left,
          animationDelay: s.delay,
          opacity: s.opacity ?? 0.8,
        }
        return (
          <svg
            key={idx}
            width={s.size}
            height={s.size}
            viewBox="0 0 24 24"
            className="absolute anim-sparkle text-[var(--accent-soft)]"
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
