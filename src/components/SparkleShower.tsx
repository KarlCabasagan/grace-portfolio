import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
} from 'react'

interface SparkleParticle {
  id: number
  left: number
  top: number
  tx: number
  ty: number
  rot: number
  glyph: string
}

export interface SparkleShowerHandle {
  trigger: () => void
}

const GLYPHS = ['♡', '✦', '♥', '✧']

export const SparkleShower = forwardRef<SparkleShowerHandle>(function SparkleShower(_props, ref) {
  const [particles, setParticles] = useState<SparkleParticle[]>([])
  const timerRef = useRef<number | null>(null)

  useImperativeHandle(
    ref,
    () => ({
      trigger: () => {
        const batchId = Date.now()
        const created: SparkleParticle[] = Array.from({ length: 14 }, (_, idx) => ({
          id: batchId + idx,
          left: 72 + (idx % 5) * 5,
          top: 4 + (idx % 3) * 2,
          tx: (idx - 6.5) * 18,
          ty: 70 + (idx % 4) * 32,
          rot: (idx - 7) * 22,
          glyph: GLYPHS[idx % GLYPHS.length],
        }))
        setParticles(created)
        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current)
        }
        timerRef.current = window.setTimeout(() => {
          setParticles([])
          timerRef.current = null
        }, 1300)
      },
    }),
    [],
  )

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  if (particles.length === 0) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {particles.map((p) => {
        const style = {
          left: `${p.left}%`,
          top: `${p.top}%`,
          '--tx': `${p.tx}px`,
          '--ty': `${p.ty}px`,
          '--rot': `${p.rot}deg`,
        } as CSSProperties
        return (
          <span
            key={p.id}
            style={style}
            className="anim-confetti-burst fixed text-[18px] text-[#e2c2ff] [text-shadow:0_0_8px_rgba(176,120,244,0.8)]"
          >
            {p.glyph}
          </span>
        )
      })}
    </div>
  )
})
