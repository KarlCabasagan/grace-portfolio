import type { CSSProperties } from 'react'

interface SparkleSpot {
  top: string
  left: string
  size: number
  delay: string
  opacity?: number
}

const SPARKLES: SparkleSpot[] = [
  { top: '6.5%', left: '5.5%', size: 18, delay: '0s', opacity: 0.9 },
  { top: '9%', left: '47%', size: 12, delay: '0.7s', opacity: 0.7 },
  { top: '12%', left: '2.6%', size: 12, delay: '1.3s', opacity: 0.65 },
  { top: '24%', left: '44%', size: 11, delay: '1.8s', opacity: 0.6 },
  { top: '27.5%', left: '96.5%', size: 13, delay: '0.4s', opacity: 0.75 },
  { top: '36%', left: '34%', size: 10, delay: '1.1s', opacity: 0.55 },
  { top: '57.5%', left: '2.4%', size: 12, delay: '0.5s', opacity: 0.65 },
  { top: '61.5%', left: '77.8%', size: 17, delay: '1.4s', opacity: 0.9 },
  { top: '74%', left: '1.6%', size: 11, delay: '0.9s', opacity: 0.55 },
  { top: '76%', left: '97%', size: 12, delay: '1.7s', opacity: 0.65 },
  { top: '87.5%', left: '6.5%', size: 10, delay: '0.2s', opacity: 0.5 },
  { top: '91%', left: '70.5%', size: 11, delay: '1.2s', opacity: 0.6 },
]

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0"
    >
      {/* Atmospheric radial violet aurora blooms */}
      <div
        className="absolute -top-28 -left-24 h-[520px] w-[520px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-[70px] right-[4%] h-[420px] w-[420px] rounded-full blur-[110px]"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 72%)' }}
      />
      <div
        className="absolute top-[33%] left-[48%] h-[380px] w-[460px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 72%)' }}
      />
      <div
        className="absolute top-[60%] right-[2%] h-[340px] w-[360px] rounded-full blur-[110px]"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 72%)' }}
      />
      <div
        className="absolute bottom-[4%] right-[8%] h-[340px] w-[420px] rounded-full blur-[115px]"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 72%)' }}
      />

      {/* Full-height silk wave ribbons mirroring reference section dividers */}
      <svg
        viewBox="0 0 1440 2160"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full anim-wave-breathe"
      >
        <defs>
          <linearGradient id="ribbonHeroGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(196, 152, 250, 0.55)" />
            <stop offset="45%" stopColor="rgba(164, 114, 238, 0.35)" />
            <stop offset="100%" stopColor="rgba(140, 88, 224, 0.25)" />
          </linearGradient>
          <linearGradient id="ribbonSoftFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(76, 46, 122, 0.38)" />
            <stop offset="50%" stopColor="rgba(46, 26, 78, 0.28)" />
            <stop offset="100%" stopColor="rgba(70, 42, 112, 0.34)" />
          </linearGradient>
          <linearGradient id="ribbonLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(176, 124, 245, 0.16)" />
            <stop offset="50%" stopColor="rgba(212, 174, 255, 0.42)" />
            <stop offset="100%" stopColor="rgba(176, 124, 245, 0.18)" />
          </linearGradient>
        </defs>

        {/* Subtle top silk drape behind navbar / hero */}
        <path
          d="M0,115 C340,35 610,175 940,120 C1180,80 1330,110 1440,65 L1440,0 L0,0 Z"
          fill="rgba(56, 32, 92, 0.26)"
        />

        {/* Hero -> About Me signature glowing wave */}
        <path
          d="M0,665 C290,605 560,605 870,662 C1130,710 1310,692 1440,655 L1440,860 C1140,910 820,840 500,875 C270,900 110,885 0,855 Z"
          fill="url(#ribbonSoftFill)"
        />
        <path
          d="M0,665 C290,605 560,605 870,662 C1130,710 1310,692 1440,655"
          fill="none"
          stroke="url(#ribbonHeroGlow)"
          strokeWidth="2.4"
        />

        {/* About -> Skills silk fold */}
        <path
          d="M0,1015 C310,975 680,1045 1030,1005 C1240,982 1350,995 1440,1022 L1440,1245 C1110,1270 760,1215 410,1245 C210,1262 90,1255 0,1235 Z"
          fill="rgba(48, 28, 82, 0.34)"
        />
        <path
          d="M0,1015 C310,975 680,1045 1030,1005 C1240,982 1350,995 1440,1022"
          fill="none"
          stroke="url(#ribbonLine)"
          strokeWidth="1.6"
        />

        {/* Skills -> Projects sweeping ribbon */}
        <path
          d="M0,1275 C280,1252 620,1305 970,1268 C1190,1245 1330,1262 1440,1290 L1440,1595 C1120,1635 760,1560 420,1595 C200,1618 85,1605 0,1580 Z"
          fill="rgba(54, 32, 90, 0.3)"
        />
        <path
          d="M0,1275 C280,1252 620,1305 970,1268 C1190,1245 1330,1262 1440,1290"
          fill="none"
          stroke="url(#ribbonLine)"
          strokeWidth="1.6"
        />

        {/* Projects -> Interests ribbon */}
        <path
          d="M0,1605 C320,1565 690,1625 1040,1585 C1235,1562 1360,1582 1440,1605 L1440,1850 C1140,1890 780,1830 430,1865 C220,1886 90,1872 0,1845 Z"
          fill="rgba(46, 26, 78, 0.36)"
        />
        <path
          d="M0,1605 C320,1565 690,1625 1040,1585 C1235,1562 1360,1582 1440,1605"
          fill="none"
          stroke="url(#ribbonLine)"
          strokeWidth="1.5"
        />

        {/* Interests -> Connect final silk curve */}
        <path
          d="M0,1875 C360,1835 720,1905 1080,1855 C1260,1830 1370,1850 1440,1872 L1440,2110 L0,2110 Z"
          fill="rgba(62, 36, 102, 0.32)"
        />
        <path
          d="M0,1875 C360,1835 720,1905 1080,1855 C1260,1830 1370,1850 1440,1872"
          fill="none"
          stroke="url(#ribbonLine)"
          strokeWidth="1.8"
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
