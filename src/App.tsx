import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { MotionConfig } from 'framer-motion'
import { NAV_ITEMS, type NavSectionId, type ThemeMode } from './data/portfolio'
import {
  isScrollSpyLocked,
  resolveActiveSection,
  resolveInitialTheme,
  type ScrollSpyLock,
} from './lib/portfolioUtils'
import { AmbientBackdrop } from './components/AmbientBackdrop'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { SkillsSection } from './components/SkillsSection'
import { ProjectsSection } from './components/ProjectsSection'
import { InterestsSection } from './components/InterestsSection'
import { ConnectSection } from './components/ConnectSection'
import { Footer } from './components/Footer'
import { ProjectsCvModal } from './components/ProjectsCvModal'
import { ContactModal } from './components/ContactModal'

interface SparkleParticle {
  id: number
  left: number
  top: number
  tx: number
  ty: number
  rot: number
  glyph: string
}

const THEME_STORAGE_KEY = 'grace-portfolio-theme'

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return resolveInitialTheme(window.localStorage.getItem(THEME_STORAGE_KEY))
    } catch {
      return 'dark'
    }
  })

  const [activeSection, setActiveSection] = useState<NavSectionId>('home')
  const [projectsModalOpen, setProjectsModalOpen] = useState(false)
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [particles, setParticles] = useState<SparkleParticle[]>([])
  const sparkleTimerRef = useRef<number | null>(null)
  const scrollLockRef = useRef<ScrollSpyLock | null>(null)
  const scrollSettleTimerRef = useRef<number | null>(null)
  const scrollRafRef = useRef<number | null>(null)

  const releaseScrollLock = useCallback(() => {
    scrollLockRef.current = null
    if (scrollSettleTimerRef.current !== null) {
      window.clearTimeout(scrollSettleTimerRef.current)
      scrollSettleTimerRef.current = null
    }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme])

  useEffect(() => {
    const updateScrollSpy = () => {
      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id)
        return {
          id: item.id,
          top: el ? el.getBoundingClientRect().top + window.scrollY : 0,
        }
      })
      const next = resolveActiveSection(
        offsets,
        window.scrollY,
        window.innerHeight,
        document.documentElement.scrollHeight,
      )
      setActiveSection((prev) => (prev === next ? prev : next))
    }

    const scheduleScrollSpy = () => {
      if (scrollRafRef.current !== null) return
      scrollRafRef.current = window.requestAnimationFrame(() => {
        scrollRafRef.current = null
        if (!isScrollSpyLocked(scrollLockRef.current, Date.now())) {
          updateScrollSpy()
        }
      })
    }

    const handleScroll = () => {
      if (isScrollSpyLocked(scrollLockRef.current, Date.now())) {
        if (scrollSettleTimerRef.current !== null) {
          window.clearTimeout(scrollSettleTimerRef.current)
        }
        scrollSettleTimerRef.current = window.setTimeout(releaseScrollLock, 160)
        return
      }
      if (scrollLockRef.current !== null) {
        releaseScrollLock()
      }
      scheduleScrollSpy()
    }

    const handleScrollEnd = () => {
      if (scrollLockRef.current !== null) {
        releaseScrollLock()
      }
    }

    const handleManualInterrupt = () => {
      if (scrollLockRef.current !== null) {
        releaseScrollLock()
      }
    }

    const handleKeyInterrupt = (e: KeyboardEvent) => {
      if (
        ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(
          e.key,
        )
      ) {
        handleManualInterrupt()
      }
    }

    updateScrollSpy()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', scheduleScrollSpy, { passive: true })
    window.addEventListener('scrollend', handleScrollEnd)
    window.addEventListener('wheel', handleManualInterrupt, { passive: true })
    window.addEventListener('touchstart', handleManualInterrupt, { passive: true })
    window.addEventListener('keydown', handleKeyInterrupt)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', scheduleScrollSpy)
      window.removeEventListener('scrollend', handleScrollEnd)
      window.removeEventListener('wheel', handleManualInterrupt)
      window.removeEventListener('touchstart', handleManualInterrupt)
      window.removeEventListener('keydown', handleKeyInterrupt)
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current)
        scrollRafRef.current = null
      }
      releaseScrollLock()
    }
  }, [releaseScrollLock])

  const scrollToSection = useCallback(
    (id: NavSectionId) => {
      const target = document.getElementById(id)
      if (!target) return
      scrollLockRef.current = { target: id, expiresAt: Date.now() + 1200 }
      if (scrollSettleTimerRef.current !== null) {
        window.clearTimeout(scrollSettleTimerRef.current)
      }
      scrollSettleTimerRef.current = window.setTimeout(releaseScrollLock, 900)
      setActiveSection(id)
      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      })
    },
    [releaseScrollLock],
  )

  const handleOpenProjectsModal = useCallback((projectId?: string) => {
    setSelectedProjectId(projectId ?? null)
    setProjectsModalOpen(true)
  }, [])

  const triggerSparkleShower = useCallback(() => {
    const glyphs = ['♡', '✦', '♥', '✧']
    const batchId = Date.now()
    const created: SparkleParticle[] = Array.from({ length: 14 }, (_, idx) => ({
      id: batchId + idx,
      left: 72 + (idx % 5) * 5,
      top: 4 + (idx % 3) * 2,
      tx: (idx - 6.5) * 18,
      ty: 70 + (idx % 4) * 32,
      rot: (idx - 7) * 22,
      glyph: glyphs[idx % glyphs.length],
    }))
    setParticles(created)
    if (sparkleTimerRef.current !== null) {
      window.clearTimeout(sparkleTimerRef.current)
    }
    sparkleTimerRef.current = window.setTimeout(() => {
      setParticles([])
      sparkleTimerRef.current = null
    }, 1300)
  }, [])

  useEffect(() => {
    return () => {
      if (sparkleTimerRef.current !== null) {
        window.clearTimeout(sparkleTimerRef.current)
      }
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative min-h-screen w-full overflow-x-clip text-[var(--text-primary)]"
        style={{ background: 'var(--bg-atmosphere)' }}
      >
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'pastel' : 'dark'))}
          onSelectSection={scrollToSection}
          onTriggerSparkles={triggerSparkleShower}
        />

        {/* Gamepad Easter Egg Particle Shower */}
        {particles.length > 0 && (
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
                  className="anim-confetti-burst fixed text-[18px] text-[#e2c2ff] drop-shadow-[0_0_8px_rgba(176,120,244,0.8)]"
                >
                  {p.glyph}
                </span>
              )
            })}
          </div>
        )}

        <main className="relative">
          <AmbientBackdrop />
          <HeroSection
            onViewProjects={() => scrollToSection('projects')}
            onContactMe={() => setContactModalOpen(true)}
          />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onOpenAllProjects={handleOpenProjectsModal} />
          <InterestsSection />
          <ConnectSection onOpenContact={() => setContactModalOpen(true)} />
        </main>

        <Footer />

        <ProjectsCvModal
          open={projectsModalOpen}
          initialProjectId={selectedProjectId}
          onClose={() => setProjectsModalOpen(false)}
        />
        <ContactModal
          open={contactModalOpen}
          onClose={() => setContactModalOpen(false)}
        />
      </div>
    </MotionConfig>
  )
}
