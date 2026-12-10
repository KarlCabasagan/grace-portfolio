import { memo } from 'react'
import { PROFILE } from '../data/portfolio'

export const Footer = memo(function Footer() {
  return (
    <footer
      className="relative z-10 border-t border-[#b886f4]/25 py-7 sm:py-8"
      style={{ backgroundColor: 'var(--bg-footer)' }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-6 text-[13.5px] sm:text-[14px] text-[var(--text-muted)] sm:flex-row sm:px-8 lg:px-10">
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
})
