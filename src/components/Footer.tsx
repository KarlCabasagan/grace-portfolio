import { PROFILE } from '../data/portfolio'

export function Footer() {
  return (
    <footer
      className="relative z-10 border-t border-[#b886f4]/25 py-3.5 backdrop-blur-md"
      style={{ backgroundColor: 'var(--bg-footer)' }}
    >
      <div className="mx-auto flex max-w-[1060px] flex-col items-center justify-between gap-2 px-5 text-[12px] text-[var(--text-muted)] sm:flex-row sm:px-7">
        <p className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)]">
          <span className="text-[var(--accent-soft)]">♡</span>
          <span>{PROFILE.brandName}</span>
        </p>

        <p className="text-center">
          &copy; 2026 {PROFILE.fullName}. All rights reserved.{' '}
          <span className="text-[var(--accent-soft)]">♡</span>
        </p>

        <p className="font-semibold text-[var(--text-secondary)]">
          Code. Dream. Level Up. <span className="text-[var(--accent-soft)]">♡</span>
        </p>
      </div>
    </footer>
  )
}
