import type { CSSProperties } from 'react'

interface SparkleSpot {
  top: string
  left: string
  size: number
  delay: string
  opacity?: number
}

interface BokehOrb {
  top: string
  left: string
  sizeClass: string
  delay: string
  duration: string
}

const SPARKLES: SparkleSpot[] = [
  { top: '4.5%', left: '4.8%', size: 17, delay: '0s', opacity: 0.92 },
  { top: '8%', left: '46.5%', size: 11, delay: '0.7s', opacity: 0.76 },
  { top: '14%', left: '2.2%', size: 12, delay: '1.3s', opacity: 0.68 },
  { top: '21%', left: '93%', size: 13, delay: '0.9s', opacity: 0.75 },
  { top: '26%', left: '43.5%', size: 10, delay: '1.8s', opacity: 0.65 },
  { top: '31%', left: '96.8%', size: 12, delay: '0.4s', opacity: 0.8 },
  { top: '39%', left: '34%', size: 10, delay: '1.1s', opacity: 0.6 },
  { top: '48%', left: '89%', size: 13, delay: '1.6s', opacity: 0.72 },
  { top: '54%', left: '2.2%', size: 11, delay: '0.5s', opacity: 0.7 },
  { top: '62%', left: '77.5%', size: 16, delay: '1.4s', opacity: 0.94 },
  { top: '72%', left: '1.6%', size: 10, delay: '0.9s', opacity: 0.6 },
  { top: '78%', left: '97%', size: 11, delay: '1.7s', opacity: 0.7 },
  { top: '86%', left: '6.5%', size: 10, delay: '0.2s', opacity: 0.56 },
  { top: '93%', left: '70%', size: 12, delay: '1.2s', opacity: 0.72 },
]

const BOKEH_ORBS: BokehOrb[] = [
  { top: '6%', left: '18%', sizeClass: 'h-2.5 w-2.5', delay: '0s', duration: '11s' },
  { top: '11%', left: '62%', sizeClass: 'h-2 w-2', delay: '2.1s', duration: '13s' },
  { top: '16%', left: '84%', sizeClass: 'h-3 w-3', delay: '1.2s', duration: '14s' },
  { top: '22%', left: '12%', sizeClass: 'h-1.5 w-1.5', delay: '3.4s', duration: '10s' },
  { top: '28%', left: '74%', sizeClass: 'h-2.5 w-2.5', delay: '0.8s', duration: '12s' },
  { top: '34%', left: '24%', sizeClass: 'h-2 w-2', delay: '4.1s', duration: '15s' },
  { top: '40%', left: '91%', sizeClass: 'h-2.5 w-2.5', delay: '1.9s', duration: '11s' },
  { top: '45%', left: '8%', sizeClass: 'h-3 w-3', delay: '2.8s', duration: '13s' },
  { top: '51%', left: '53%', sizeClass: 'h-2 w-2', delay: '0.5s', duration: '12s' },
  { top: '58%', left: '82%', sizeClass: 'h-1.5 w-1.5', delay: '3.1s', duration: '10s' },
  { top: '64%', left: '15%', sizeClass: 'h-2.5 w-2.5', delay: '1.4s', duration: '14s' },
  { top: '69%', left: '64%', sizeClass: 'h-3 w-3', delay: '4.6s', duration: '15s' },
  { top: '75%', left: '38%', sizeClass: 'h-2 w-2', delay: '2.3s', duration: '11s' },
  { top: '81%', left: '87%', sizeClass: 'h-2.5 w-2.5', delay: '0.9s', duration: '13s' },
  { top: '85%', left: '22%', sizeClass: 'h-2 w-2', delay: '3.8s', duration: '12s' },
  { top: '90%', left: '56%', sizeClass: 'h-3 w-3', delay: '1.7s', duration: '14s' },
  { top: '94%', left: '14%', sizeClass: 'h-2.5 w-2.5', delay: '2.6s', duration: '12s' },
  { top: '96%', left: '81%', sizeClass: 'h-2 w-2', delay: '0.4s', duration: '11s' },
]

const BAND_MASK_STYLE: CSSProperties = {
  maskImage:
    'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
  WebkitMaskImage:
    'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
  mixBlendMode: 'var(--mist-blend)' as CSSProperties['mixBlendMode'],
  opacity: 'var(--mist-opacity)',
}

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0"
    >
      {/* Layer 1: Animated Painterly Cloud-Mist Veils (feathered top & bottom so bands merge seamlessly) */}
      <div className="absolute -top-[3%] inset-x-[-8%] h-[40%]" style={BAND_MASK_STYLE}>
        <img
          src="/assets/backdrops/dreamy-mist.png"
          alt=""
          className="h-full w-full object-cover object-center anim-mist-drift-a"
        />
      </div>
      <div className="absolute top-[30%] inset-x-[-8%] h-[42%]" style={BAND_MASK_STYLE}>
        <img
          src="/assets/backdrops/dreamy-mist.png"
          alt=""
          className="h-full w-full object-cover object-center -scale-x-100 anim-mist-drift-b"
          style={{ animationDelay: '-9s' }}
        />
      </div>
      <div className="absolute bottom-[-4%] inset-x-[-8%] h-[42%]" style={BAND_MASK_STYLE}>
        <img
          src="/assets/backdrops/dreamy-mist.png"
          alt=""
          className="h-full w-full object-cover object-center anim-mist-drift-a"
          style={{ animationDelay: '-16s' }}
        />
      </div>

      {/* Layer 2: Volumetric Multi-Tone Fog & Creamy Lavender Cloud Banks */}
      <div
        className="absolute -top-28 -left-24 h-[580px] w-[620px] rounded-full blur-[120px] anim-cloud-breathe"
        style={{ background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 72%)' }}
      />
      <div
        className="absolute top-[40px] right-[-4%] h-[580px] w-[640px] rounded-full blur-[115px] anim-cloud-breathe"
        style={{
          background: 'radial-gradient(circle, var(--aura-glow-lilac) 0%, transparent 72%)',
          animationDelay: '-3.5s',
        }}
      />
      <div
        className="absolute top-[16%] left-[18%] h-[440px] w-[720px] rounded-full blur-[130px] anim-cloud-breathe"
        style={{
          background: 'radial-gradient(circle, var(--aura-cloud-crest) 0%, transparent 74%)',
          animationDelay: '-7s',
        }}
      />
      <div
        className="absolute top-[31%] left-[38%] h-[480px] w-[640px] rounded-full blur-[135px] anim-cloud-breathe"
        style={{
          background: 'radial-gradient(circle, var(--aura-glow) 0%, transparent 72%)',
          animationDelay: '-5s',
        }}
      />
      <div
        className="absolute top-[47%] -left-20 h-[440px] w-[540px] rounded-full blur-[120px] anim-cloud-breathe"
        style={{
          background: 'radial-gradient(circle, var(--aura-glow-lilac) 0%, transparent 72%)',
          animationDelay: '-9s',
        }}
      />
      <div
        className="absolute top-[60%] right-[-2%] h-[480px] w-[580px] rounded-full blur-[125px] anim-cloud-breathe"
        style={{
          background: 'radial-gradient(circle, var(--aura-cloud-crest) 0%, transparent 72%)',
          animationDelay: '-2.5s',
        }}
      />
      <div
        className="absolute bottom-[6%] -left-16 h-[460px] w-[620px] rounded-full blur-[110px] anim-cloud-breathe"
        style={{
          background: 'radial-gradient(circle, var(--aura-cloud-crest) 0%, transparent 72%)',
          animationDelay: '-6s',
        }}
      />
      <div
        className="absolute bottom-[2%] right-[-2%] h-[500px] w-[660px] rounded-full blur-[115px] anim-cloud-breathe"
        style={{
          background: 'radial-gradient(circle, var(--aura-glow-lilac) 0%, transparent 72%)',
          animationDelay: '-11s',
        }}
      />

      {/* Layer 3: Feathered Luminous Silk Aurora Ribbons */}
      <svg
        viewBox="0 0 1440 3600"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full anim-wave-breathe"
      >
        <defs>
          <linearGradient id="ribbon-fill-hero" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9c64ec" stopOpacity="0.34" />
            <stop offset="50%" stopColor="#c79cf9" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#7240ba" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="ribbon-fill-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8551d4" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#b282f6" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#562c96" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="ribbon-fill-bottom" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a772f4" stopOpacity="0.32" />
            <stop offset="60%" stopColor="#d9b8ff" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#7744be" stopOpacity="0.18" />
          </linearGradient>
          <filter id="aurora-band-blur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <filter id="aurora-crest-glow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        {/* Top veiled mist ribbon */}
        <path
          d="M0,140 C320,38 620,190 960,126 C1180,84 1340,122 1440,68 L1440,0 L0,0 Z"
          fill="url(#ribbon-fill-mid)"
          filter="url(#aurora-band-blur)"
        />

        {/* Hero -> About Me hazy silk plume + glowing mist crest */}
        <path
          d="M0,760 C300,690 585,698 910,775 C1160,835 1325,805 1440,750 L1440,1110 C1120,1175 800,1065 470,1115 C245,1148 100,1115 0,1070 Z"
          fill="url(#ribbon-fill-hero)"
          filter="url(#aurora-band-blur)"
        />
        <path
          d="M0,760 C300,690 585,698 910,775 C1160,835 1325,805 1440,750"
          fill="none"
          vectorEffect="non-scaling-stroke"
          filter="url(#aurora-crest-glow)"
          style={{ stroke: 'var(--wave-stroke)' }}
          strokeWidth="12"
          strokeOpacity="0.55"
        />
        <path
          d="M0,760 C300,690 585,698 910,775 C1160,835 1325,805 1440,750"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--wave-stroke)' }}
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />

        {/* About -> Skills hazy silk fold */}
        <path
          d="M0,1380 C310,1325 680,1415 1030,1360 C1240,1328 1350,1345 1440,1385 L1440,1740 C1110,1785 760,1695 410,1740 C210,1765 90,1750 0,1715 Z"
          fill="url(#ribbon-fill-mid)"
          filter="url(#aurora-band-blur)"
        />
        <path
          d="M0,1380 C310,1325 680,1415 1030,1360 C1240,1328 1350,1345 1440,1385"
          fill="none"
          vectorEffect="non-scaling-stroke"
          filter="url(#aurora-crest-glow)"
          style={{ stroke: 'var(--wave-stroke-soft)' }}
          strokeWidth="10"
          strokeOpacity="0.5"
        />
        <path
          d="M0,1380 C310,1325 680,1415 1030,1360 C1240,1328 1350,1345 1440,1385"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--wave-stroke-soft)' }}
          strokeWidth="1.2"
          strokeOpacity="0.38"
        />

        {/* Skills -> Projects sweeping hazy ribbon */}
        <path
          d="M0,2040 C280,1995 620,2085 970,2020 C1190,1982 1330,2012 1440,2060 L1440,2460 C1120,2518 760,2408 420,2458 C200,2490 85,2475 0,2430 Z"
          fill="url(#ribbon-fill-hero)"
          filter="url(#aurora-band-blur)"
        />
        <path
          d="M0,2040 C280,1995 620,2085 970,2020 C1190,1982 1330,2012 1440,2060"
          fill="none"
          vectorEffect="non-scaling-stroke"
          filter="url(#aurora-crest-glow)"
          style={{ stroke: 'var(--wave-stroke-soft)' }}
          strokeWidth="10"
          strokeOpacity="0.5"
        />
        <path
          d="M0,2040 C280,1995 620,2085 970,2020 C1190,1982 1330,2012 1440,2060"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--wave-stroke-soft)' }}
          strokeWidth="1.2"
          strokeOpacity="0.36"
        />

        {/* Projects -> Interests hazy ribbon */}
        <path
          d="M0,2660 C320,2605 690,2685 1040,2625 C1235,2592 1360,2620 1440,2660 L1440,3040 C1140,3095 780,3008 430,3062 C220,3092 90,3070 0,3025 Z"
          fill="url(#ribbon-fill-mid)"
          filter="url(#aurora-band-blur)"
        />
        <path
          d="M0,2660 C320,2605 690,2685 1040,2625 C1235,2592 1360,2620 1440,2660"
          fill="none"
          vectorEffect="non-scaling-stroke"
          filter="url(#aurora-crest-glow)"
          style={{ stroke: 'var(--wave-stroke-soft)' }}
          strokeWidth="9"
          strokeOpacity="0.48"
        />
        <path
          d="M0,2660 C320,2605 690,2685 1040,2625 C1235,2592 1360,2620 1440,2660"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--wave-stroke-soft)' }}
          strokeWidth="1.1"
          strokeOpacity="0.35"
        />

        {/* Interests -> Connect luminous lavender cloud veil */}
        <path
          d="M0,3140 C360,3080 720,3188 1080,3112 C1260,3074 1370,3106 1440,3140 L1440,3600 L0,3600 Z"
          fill="url(#ribbon-fill-bottom)"
          filter="url(#aurora-band-blur)"
        />
        <path
          d="M0,3140 C360,3080 720,3188 1080,3112 C1260,3074 1370,3106 1440,3140"
          fill="none"
          vectorEffect="non-scaling-stroke"
          filter="url(#aurora-crest-glow)"
          style={{ stroke: 'var(--wave-stroke)' }}
          strokeWidth="12"
          strokeOpacity="0.58"
        />
        <path
          d="M0,3140 C360,3080 720,3188 1080,3112 C1260,3074 1370,3106 1440,3140"
          fill="none"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--wave-stroke)' }}
          strokeWidth="1.4"
          strokeOpacity="0.45"
        />
      </svg>

      {/* Layer 4: Dreamy Soft Bokeh Orbs & Haloed 4-Point Sparkles */}
      {BOKEH_ORBS.map((orb, idx) => (
        <span
          key={`bokeh-${idx}`}
          className={`absolute rounded-full bg-[var(--accent-soft)] blur-[2px] anim-bokeh-drift ${orb.sizeClass}`}
          style={{
            top: orb.top,
            left: orb.left,
            animationDelay: orb.delay,
            animationDuration: orb.duration,
          }}
        />
      ))}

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
            className="absolute anim-sparkle text-[var(--accent-soft)] drop-shadow-[0_0_8px_rgba(216,180,254,0.85)]"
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
