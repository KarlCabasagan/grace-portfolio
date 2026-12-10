import { memo } from 'react'
import { PROFILE } from '../data/portfolio'
import { KuromiEmblemIcon, SparkleStar } from './KawaiiIcons'

interface PortfolioLoaderProps {
  progress: number
  phase: 'loading' | 'exiting'
}

export const PortfolioLoader = memo(function PortfolioLoader({
  progress,
  phase,
}: PortfolioLoaderProps) {
  const clamped = Math.min(1, Math.max(0, progress))
  const percent = Math.round(clamped * 100)

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy={phase === 'loading'}
      aria-label={`Loading portfolio assets, ${percent}% complete`}
      data-phase={phase}
      className="portfolio-loader fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 select-none"
      style={{ background: 'var(--bg-atmosphere)' }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(176, 120, 244, 0.22) 0%, rgba(176, 120, 244, 0.06) 46%, transparent 70%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="relative flex items-center justify-center">
          <SparkleStar className="absolute -left-7 -top-2 h-4 w-4 text-[var(--accent-soft)] anim-sparkle" />
          <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[var(--border-card-bright)] bg-[var(--bg-card-strong)] shadow-[0_12px_36px_-6px_rgba(176,120,244,0.45)]">
            <KuromiEmblemIcon className="h-16 w-16 anim-kuromi-bob" />
          </div>
          <SparkleStar
            className="absolute -right-7 bottom-0 h-3.5 w-3.5 text-[var(--text-hand)] anim-sparkle"
            style={{ animationDelay: '0.9s' }}
          />
        </div>

        <p className="mt-5 font-display text-[24px] sm:text-[26px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
          {PROFILE.brandName}{' '}
          <span className="text-[var(--accent-soft)]" aria-hidden="true">
            ♡
          </span>
        </p>
        <p className="mt-1 text-[13.5px] font-semibold text-[var(--text-muted)]">
          Preparing portfolio…
        </p>

        <div className="mt-5 flex flex-col items-center gap-2">
          <div className="h-2 w-56 sm:w-64 overflow-hidden rounded-full border border-[var(--tag-border)] bg-[var(--tag-bg)]">
            <div
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[var(--accent-grad-from)] to-[var(--accent-grad-to)] transition-transform duration-180 ease-[var(--ease-out-ui)]"
              style={{ transform: `scaleX(${clamped})` }}
            />
          </div>
          <span className="text-[12px] font-bold tabular-nums text-[var(--accent-soft)]">
            {percent}%
          </span>
        </div>
      </div>
    </div>
  )
})
