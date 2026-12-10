import type { CSSProperties } from 'react'

interface SparkleSpot {
  top: string
  left: string
  size: number
  delay: string
  opacity?: number
}

const SPARKLES: SparkleSpot[] = [
  { top: '7%', left: '5%', size: 17, delay: '0s', opacity: 0.9 },
  { top: '9%', left: '46.5%', size: 11, delay: '0.7s', opacity: 0.72 },
  { top: '12.5%', left: '2.2%', size: 12, delay: '1.3s', opacity: 0.65 },
  { top: '26%', left: '43.5%', size: 10, delay: '1.8s', opacity: 0.65 },
  { top: '28%', left: '96.8%', size: 12, delay: '0.4s', opacity: 0.78 },
  { top: '34%', left: '34%', size: 10, delay: '1.1s', opacity: 0.58 },
  { top: '57%', left: '2.2%', size: 11, delay: '0.5s', opacity: 0.68 },
  { top: '61%', left: '77.5%', size: 16, delay: '1.4s', opacity: 0.92 },
  { top: '74%', left: '1.6%', size: 10, delay: '0.9s', opacity: 0.58 },
  { top: '76%', left: '97%', size: 11, delay: '1.7s', opacity: 0.68 },
  { top: '87.5%', left: '6.5%', size: 10, delay: '0.2s', opacity: 0.52 },
  { top: '91%', left: '70%', size: 11, delay: '1.2s', opacity: 0.65 },
]

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0"
    >
      {/* Atmospheric radial violet aurora blooms */}
      <div
        className="absolute -top-24 -left-24 h-[480px] w-[480px] rounded-full blur-[115px]"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-[40px] right-[3%] h-[420px] w-[420px] rounded-full blur-[110px]"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 72%)' }}
      />
      <div
        className="absolute top-[30%] left-[44%] h-[360px] w-[460px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 72%)' }}
      />
      <div
        className="absolute top-[58%] right-[2%] h-[320px] w-[360px] rounded-full blur-[110px]"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 72%)' }}
      />
      <div
        className="absolute bottom-[3%] right-[6%] h-[320px] w-[440px] rounded-full blur-[110px]"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 72%)' }}
      />

      {/* Full-height silk wave ribbons calibrated to reference 1024x1536 bands */}
      <svg
        viewBox="0 0 1440 1600"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full anim-wave-breathe"
      >
        <path
          d="M0,95 C320,25 620,145 960,96 C1180,64 1340,92 1440,52 L1440,0 L0,0 Z"
          style={{ fill: 'var(--wave-fill-2)' }}
        />

        {/* Hero -> About Me signature glowing diagonal silk wave */}
        <path
          d="M0,455 C300,404 585,408 910,462 C1160,502 1325,482 1440,446 L1440,645 C1120,695 800,628 470,662 C245,685 100,665 0,635 Z"
          style={{ fill: 'var(--wave-fill-1)' }}
        />
        <path
          d="M0,455 C300,404 585,408 910,462 C1160,502 1325,482 1440,446"
          fill="none"
          style={{ stroke: 'var(--wave-stroke)' }}
          strokeWidth="2.8"
        />

        {/* About -> Skills silk fold */}
        <path
          d="M0,728 C310,692 680,748 1030,715 C1240,695 1350,705 1440,730 L1440,910 C1110,938 760,882 410,910 C210,926 90,920 0,900 Z"
          style={{ fill: 'var(--wave-fill-2)' }}
        />
        <path
          d="M0,728 C310,692 680,748 1030,715 C1240,695 1350,705 1440,730"
          fill="none"
          style={{ stroke: 'var(--wave-stroke-soft)' }}
          strokeWidth="1.8"
        />

        {/* Skills -> Projects sweeping ribbon */}
        <path
          d="M0,925 C280,902 620,952 970,916 C1190,895 1330,912 1440,938 L1440,1180 C1120,1218 760,1150 420,1180 C200,1200 85,1190 0,1165 Z"
          style={{ fill: 'var(--wave-fill-2)' }}
        />
        <path
          d="M0,925 C280,902 620,952 970,916 C1190,895 1330,912 1440,938"
          fill="none"
          style={{ stroke: 'var(--wave-stroke-soft)' }}
          strokeWidth="1.7"
        />

        {/* Projects -> Interests ribbon */}
        <path
          d="M0,1195 C320,1160 690,1210 1040,1175 C1235,1155 1360,1172 1440,1195 L1440,1380 C1140,1415 780,1362 430,1395 C220,1414 90,1400 0,1375 Z"
          style={{ fill: 'var(--wave-fill-2)' }}
        />
        <path
          d="M0,1195 C320,1160 690,1210 1040,1175 C1235,1155 1360,1172 1440,1195"
          fill="none"
          style={{ stroke: 'var(--wave-stroke-soft)' }}
          strokeWidth="1.6"
        />

        {/* Interests -> Connect final silk curve */}
        <path
          d="M0,1395 C360,1358 720,1422 1080,1378 C1260,1355 1370,1374 1440,1394 L1440,1595 L0,1595 Z"
          style={{ fill: 'var(--wave-fill-3)' }}
        />
        <path
          d="M0,1395 C360,1358 720,1422 1080,1378 C1260,1355 1370,1374 1440,1394"
          fill="none"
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
