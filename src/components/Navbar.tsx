import { memo, useCallback, useEffect, useRef, useState } from 'react'
import {
  FolderKanban,
  Home,
  Mail,
  Menu,
  Moon,
  SlidersHorizontal,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react'
import { NAV_ITEMS, PROFILE, type NavSectionId, type ThemeMode } from '../data/portfolio'
import { GamepadIcon, KuromiEmblemIcon } from './KawaiiIcons'

interface NavbarProps {
  activeSection: NavSectionId
  theme: ThemeMode
  onToggleTheme: () => void
  onSelectSection: (id: NavSectionId) => void
  onTriggerSparkles: () => void
}

function NavItemIcon({ id }: { id: NavSectionId }) {
  const cls = 'w-4 h-4 shrink-0'
  switch (id) {
    case 'home':
      return <Home className={cls} />
    case 'about':
      return <User className={cls} />
    case 'projects':
      return <FolderKanban className={cls} />
    case 'skills':
      return <SlidersHorizontal className={cls} />
    case 'interests':
      return <Sparkles className={cls} />
    case 'contact':
      return <Mail className={cls} />
  }
}

export const Navbar = memo(function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onSelectSection,
  onTriggerSparkles,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef<HTMLElement | null>(null)
  const linkRefs = useRef<Partial<Record<NavSectionId, HTMLAnchorElement | null>>>({})
  const [pillMetrics, setPillMetrics] = useState<
    Partial<Record<NavSectionId, { left: number; width: number }>>
  >({})
  const [pillAnimate, setPillAnimate] = useState(false)

  const measureAllLinks = useCallback(() => {
    const next: Partial<Record<NavSectionId, { left: number; width: number }>> = {}
    let changed = false
    for (const item of NAV_ITEMS) {
      const el = linkRefs.current[item.id]
      if (!el) continue
      const left = el.offsetLeft
      const width = el.offsetWidth
      next[item.id] = { left, width }
      const prev = pillMetrics[item.id]
      if (!prev || prev.left !== left || prev.width !== width) {
        changed = true
      }
    }
    if (changed) {
      setPillMetrics(next)
    }
  }, [pillMetrics])

  const measureAllLinksRef = useRef(measureAllLinks)
  measureAllLinksRef.current = measureAllLinks

  useEffect(() => {
    measureAllLinksRef.current()
    const rafId = window.requestAnimationFrame(() => {
      setPillAnimate(true)
    })
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  useEffect(() => {
    const navEl = navRef.current
    if (!navEl) return

    let observer: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        measureAllLinksRef.current()
      })
      observer.observe(navEl)
    }

    let cancelled = false
    document.fonts?.ready.then(() => {
      if (!cancelled) {
        measureAllLinksRef.current()
      }
    })

    return () => {
      cancelled = true
      observer?.disconnect()
    }
  }, [])

  const pillStyle = pillMetrics[activeSection] ?? { left: 0, width: 0 }

  const handleNavClick = (id: NavSectionId) => {
    setMobileOpen(false)
    onSelectSection(id)
  }

  return (
    <header
      className="sticky top-0 z-40 h-[68px] w-full border-b border-white/[0.08] backdrop-blur-sm"
      style={{ backgroundColor: 'var(--bg-nav)' }}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Left brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            handleNavClick('home')
          }}
          className="group inline-flex items-center gap-2.5 rounded-full py-1.5 pr-2 text-left transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          <KuromiEmblemIcon className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:-rotate-6" />
          <span className="whitespace-nowrap font-display text-[17px] font-bold tracking-[-0.01em] text-[var(--text-primary)]">
            {PROFILE.brandName}
          </span>
          <span className="text-[14px] text-[var(--accent-soft)]" aria-hidden="true">
            ♥
          </span>
        </a>

        {/* Center pill navigation (desktop) */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="relative hidden md:flex items-center gap-1.5"
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 bottom-0 left-0 rounded-full bg-gradient-to-r from-[#b57cf6] to-[#c798fb] shadow-[0_4px_16px_rgba(176,120,244,0.52)] will-change-transform motion-reduce:transition-none ${
              pillAnimate
                ? 'transition-[transform,width] duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)]'
                : ''
            }`}
            style={{
              transform: `translate3d(${pillStyle.left}px, 0, 0)`,
              width: `${pillStyle.width}px`,
              opacity: pillStyle.width > 0 ? 1 : 0,
            }}
          />
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                ref={(el) => {
                  linkRefs.current[item.id] = el
                }}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(item.id)
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-bold ${
                  isActive
                    ? 'text-[#1c0836]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="relative z-10 inline-flex items-center gap-2 transition-transform duration-150 group-active:scale-[0.97]">
                  <NavItemIcon id={item.id} />
                  {item.label}
                </span>
              </a>
            )
          })}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onTriggerSparkles}
            title="Play Kuromi Sparkle Burst!"
            aria-label="Trigger kawaii sparkle burst"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent transition-transform duration-150 hover:scale-110 active:scale-95 cursor-pointer"
          >
            <GamepadIcon className="h-6.5 w-6.5" />
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={theme === 'pastel'}
            aria-label={
              theme === 'dark'
                ? 'Switch to pastel lavender theme'
                : 'Switch to dark Kuromi theme'
            }
            onClick={onToggleTheme}
            className="relative inline-flex h-[26px] w-[50px] items-center rounded-full border border-[var(--border-card-bright)] bg-[#3a2559] p-0.5 active:scale-95 cursor-pointer"
          >
            <span
              className={`inline-flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#e4cbfd] text-[#220e3d] shadow transition-transform duration-200 ${
                theme === 'pastel' ? 'translate-x-[24px]' : 'translate-x-0'
              }`}
            >
              {theme === 'pastel' ? (
                <Sun className="h-3 w-3" />
              ) : (
                <Moon className="h-3 w-3" />
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9.5 w-9.5 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--text-primary)] active:scale-95 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="border-b border-[var(--border-card-bright)] px-4 py-3 shadow-2xl backdrop-blur-xl md:hidden"
          style={{ backgroundColor: 'var(--bg-drawer)' }}
        >
          <nav aria-label="Mobile navigation" className="grid grid-cols-3 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(item.id)
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-bold transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-[#b57cf6] to-[#c798fb] text-[#1c0836]'
                      : 'bg-[var(--bg-card)] text-[var(--text-secondary)]'
                  }`}
                >
                  <NavItemIcon id={item.id} />
                  {item.label}
                </a>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
})
