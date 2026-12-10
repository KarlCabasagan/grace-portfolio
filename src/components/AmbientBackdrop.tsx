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
        style={{ background: 'radial-gradient(circle, rgba(168,110,245,0.34) 0%, transparent 72%)' }}
      />
      <div
        className="absolute top-[30%] left-[44%] h-[360px] w-[460px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 72%)' }}
      />
      <div
        className="absolute top-[58%] right-[2%] h-[320px] w-[360px] rounded-full blur-[110px]"
        style={{ background: 'radial-gradient(circle, rgba(164,104,242,0.3) 0%, transparent 72%)' }}
      />
      <div
        className="absolute bottom-[3%] right-[6%] h-[320px] w-[440px] rounded-full blur-[110px]"
        style={{ background: 'radial-gradient(circle, rgba(168,110,245,0.32) 0%, transparent 72%)' }}
      />

      {/* Full-height silk wave ribbons calibrated to reference 1024x1536 bands */}
      <svg
        viewBox="0 0 1440 1600"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full anim-wave-breathe"
      >
        <defs>
          <linearGradient id="ribbonHeroGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(216, 178, 255, 0.72)" />
            <stop offset="45%" stopColor="rgba(182, 134, 248, 0.48)" />
            <stop offset="100%" stopColor="rgba(154, 102, 232, 0.36)" />
          </linearGradient>
          <linearGradient id="ribbonHeroFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(116, 72, 178, 0.48)" />
            <stop offset="45%" stopColor="rgba(68, 38, 110, 0.34)" />
            <stop offset="100%" stopColor="rgba(96, 56, 152, 0.42)" />
          </linearGradient>
          <linearGradient id="ribbonLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(182, 134, 248, 0.2)" />
            <stop offset="50%" stopColor="rgba(220, 184, 255, 0.5)" />
            <stop offset="100%" stopColor="rgba(182, 134, 248, 0.22)" />
          </linearGradient>
        </defs>

        {/* Subtle top silk drape behind navbar / hero */}
        <path
          d="M0,95 C320,25 620,145 960,96 C1180,64 1340,92 1440,52 L1440,0 L0,0 Z"
          fill="rgba(60, 34, 98, 0.3)"
        />

        {/* Hero -> About Me signature glowing diagonal silk wave */}
        <path
          d="M0,478 C300,425 585,428 910,482 C1160,524 1325,505 1440,468 L1440,665 C1120,715 800,648 470,682 C245,705 100,685 0,655 Z"
          fill="url(#ribbonHeroFill)"
        />
        <path
          d="M0,478 C300,425 585,428 910,482 C1160,524 1325,505 1440,468"
          fill="none"
          stroke="url(#ribbonHeroGlow)"
          strokeWidth="2.8"
        />

        {/* About -> Skills silk fold */}
        <path
          d="M0,745 C310,708 680,765 1030,732 C1240,712 1350,722 1440,748 L1440,928 C1110,955 760,900 410,928 C210,944 90,938 0,918 Z"
          fill="rgba(52, 30, 88, 0.36)"
        />
        <path
          d="M0,745 C310,708 680,765 1030,732 C1240,712 1350,722 1440,748"
          fill="none"
          stroke="url(#ribbonLine)"
          strokeWidth="1.8"
        />

        {/* Skills -> Projects sweeping ribbon */}
        <path
          d="M0,945 C280,922 620,972 970,936 C1190,915 1330,932 1440,958 L1440,1195 C1120,1232 760,1165 420,1195 C200,1215 85,1205 0,1180 Z"
          fill="rgba(58, 34, 96, 0.32)"
        />
        <path
          d="M0,945 C280,922 620,972 970,936 C1190,915 1330,932 1440,958"
          fill="none"
          stroke="url(#ribbonLine)"
          strokeWidth="1.7"
        />

        {/* Projects -> Interests ribbon */}
        <path
          d="M0,1210 C320,1175 690,1225 1040,1190 C1235,1170 1360,1188 1440,1210 L1440,1390 C1140,1425 780,1372 430,1405 C220,1424 90,1410 0,1385 Z"
          fill="rgba(48, 28, 82, 0.38)"
        />
        <path
          d="M0,1210 C320,1175 690,1225 1040,1190 C1235,1170 1360,1188 1440,1210"
          fill="none"
          stroke="url(#ribbonLine)"
          strokeWidth="1.6"
        />

        {/* Interests -> Connect final silk curve */}
        <path
          d="M0,1405 C360,1368 720,1432 1080,1388 C1260,1365 1370,1384 1440,1404 L1440,1595 L0,1595 Z"
          fill="rgba(78, 46, 126, 0.38)"
        />
        <path
          d="M0,1405 C360,1368 720,1432 1080,1388 C1260,1365 1370,1384 1440,1404"
          fill="none"
          stroke="url(#ribbonHeroGlow)"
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
            className="absolute anim-sparkle text-[#e6d0ff]"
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
