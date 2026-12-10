import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { NAV_ITEMS, type NavSectionId, type ThemeMode } from './data/portfolio'
import {
  isScrollSpyLocked,
  resolveActiveSection,
  resolveInitialTheme,
  type ScrollSpyLock,
  type SectionOffset,
} from './lib/portfolioUtils'
import {
  PORTFOLIO_PRELOAD_ASSETS,
  preloadPortfolioAssets,
} from './lib/assetPreloader'
import { AmbientBackdrop } from './components/AmbientBackdrop'
import { Navbar } from './components/Navbar'
import { PortfolioLoader } from './components/PortfolioLoader'
import { SparkleShower, type SparkleShowerHandle } from './components/SparkleShower'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { SkillsSection } from './components/SkillsSection'
import { ProjectsSection } from './components/ProjectsSection'
import { InterestsSection } from './components/InterestsSection'
import { ConnectSection } from './components/ConnectSection'
import { Footer } from './components/Footer'

const ProjectsCvModal = lazy(() =>
  import('./components/ProjectsCvModal').then((m) => ({ default: m.ProjectsCvModal })),
)
const ContactModal = lazy(() =>
  import('./components/ContactModal').then((m) => ({ default: m.ContactModal })),
)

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
  const [hasOpenedProjects, setHasOpenedProjects] = useState(false)
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [hasOpenedContact, setHasOpenedContact] = useState(false)
  const [loaderPhase, setLoaderPhase] = useState<'loading' | 'exiting' | 'done'>('loading')
  const [loadProgress, setLoadProgress] = useState(0)

  const mainRef = useRef<HTMLElement | null>(null)
  const sparkleShowerRef = useRef<SparkleShowerHandle | null>(null)
  const offsetsRef = useRef<SectionOffset[]>([])
  const docHeightRef = useRef<number>(0)
  const scrollLockRef = useRef<ScrollSpyLock | null>(null)
  const scrollSettleTimerRef = useRef<number | null>(null)
  const scrollRafRef = useRef<number | null>(null)
  const measureRafRef = useRef<number | null>(null)
  const themeSaveTimerRef = useRef<number | null>(null)

  const releaseScrollLock = useCallback(() => {
    scrollLockRef.current = null
    if (scrollSettleTimerRef.current !== null) {
      window.clearTimeout(scrollSettleTimerRef.current)
      scrollSettleTimerRef.current = null
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'

    let floorTimer: number | null = null
    let holdTimer: number | null = null
    let exitTimer: number | null = null

    const minFloorPromise = new Promise<void>((resolve) => {
      floorTimer = window.setTimeout(resolve, 350)
    })

    const preloadPromise = preloadPortfolioAssets(PORTFOLIO_PRELOAD_ASSETS, {
      timeoutMs: 4500,
      onProgress: (p) => {
        if (!cancelled) {
          setLoadProgress((prev) => (p > prev ? p : prev))
        }
      },
    })

    Promise.all([preloadPromise, minFloorPromise]).then(() => {
      if (cancelled) return
      setLoadProgress(1)
      holdTimer = window.setTimeout(() => {
        if (cancelled) return
        setLoaderPhase('exiting')
        document.documentElement.style.overflow = prevOverflow
        exitTimer = window.setTimeout(() => {
          if (!cancelled) {
            setLoaderPhase('done')
          }
        }, 300)
      }, 120)
    })

    return () => {
      cancelled = true
      document.documentElement.style.overflow = prevOverflow
      if (floorTimer !== null) window.clearTimeout(floorTimer)
      if (holdTimer !== null) window.clearTimeout(holdTimer)
      if (exitTimer !== null) window.clearTimeout(exitTimer)
    }
  }, [])

  useEffect(() => {
    if (document.documentElement.dataset.theme !== theme) {
      document.documentElement.dataset.theme = theme
    }
  }, [theme])

  useEffect(() => {
    return () => {
      if (themeSaveTimerRef.current !== null) {
        window.clearTimeout(themeSaveTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const syncSectionMetrics = () => {
      offsetsRef.current = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id)
        return {
          id: item.id,
          top: el ? el.getBoundingClientRect().top + window.scrollY : 0,
        }
      })
      docHeightRef.current = document.documentElement.scrollHeight
    }

    const updateScrollSpy = () => {
      const next = resolveActiveSection(
        offsetsRef.current,
        window.scrollY,
        window.innerHeight,
        docHeightRef.current,
      )
      setActiveSection((prev) => (prev === next ? prev : next))
    }

    const scheduleMetricsSync = () => {
      if (measureRafRef.current !== null) return
      measureRafRef.current = window.requestAnimationFrame(() => {
        measureRafRef.current = null
        syncSectionMetrics()
        if (!isScrollSpyLocked(scrollLockRef.current, Date.now())) {
          updateScrollSpy()
        }
      })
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
      scheduleMetricsSync()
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

    syncSectionMetrics()
    updateScrollSpy()

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && mainRef.current
        ? new ResizeObserver(() => {
            scheduleMetricsSync()
          })
        : null
    if (resizeObserver && mainRef.current) {
      resizeObserver.observe(mainRef.current)
    }

    let cancelled = false
    document.fonts?.ready.then(() => {
      if (!cancelled) {
        scheduleMetricsSync()
      }
    })

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', scheduleMetricsSync, { passive: true })
    window.addEventListener('scrollend', handleScrollEnd)
    window.addEventListener('wheel', handleManualInterrupt, { passive: true })
    window.addEventListener('touchstart', handleManualInterrupt, { passive: true })
    window.addEventListener('keydown', handleKeyInterrupt)
    return () => {
      cancelled = true
      resizeObserver?.disconnect()
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', scheduleMetricsSync)
      window.removeEventListener('scrollend', handleScrollEnd)
      window.removeEventListener('wheel', handleManualInterrupt)
      window.removeEventListener('touchstart', handleManualInterrupt)
      window.removeEventListener('keydown', handleKeyInterrupt)
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current)
        scrollRafRef.current = null
      }
      if (measureRafRef.current !== null) {
        window.cancelAnimationFrame(measureRafRef.current)
        measureRafRef.current = null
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

  const handleToggleTheme = useCallback(() => {
    const next: ThemeMode =
      document.documentElement.dataset.theme === 'pastel' ? 'dark' : 'pastel'
    document.documentElement.dataset.theme = next
    setTheme(next)
    if (themeSaveTimerRef.current !== null) {
      window.clearTimeout(themeSaveTimerRef.current)
    }
    themeSaveTimerRef.current = window.setTimeout(() => {
      themeSaveTimerRef.current = null
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next)
      } catch {
        // Ignore storage failures in restricted contexts
      }
    }, 0)
  }, [])

  const handleViewProjects = useCallback(() => {
    scrollToSection('projects')
  }, [scrollToSection])

  const handleOpenProjectsModal = useCallback((projectId?: string) => {
    setSelectedProjectId(projectId ?? null)
    setHasOpenedProjects(true)
    setProjectsModalOpen(true)
  }, [])

  const handleCloseProjectsModal = useCallback(() => {
    setProjectsModalOpen(false)
  }, [])

  const handleOpenContact = useCallback(() => {
    setHasOpenedContact(true)
    setContactModalOpen(true)
  }, [])

  const handleCloseContact = useCallback(() => {
    setContactModalOpen(false)
  }, [])

  const handleTriggerSparkles = useCallback(() => {
    sparkleShowerRef.current?.trigger()
  }, [])

  const animationsPaused = loaderPhase === 'loading'

  return (
    <div
      className="relative min-h-screen w-full overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]"
    >
      {loaderPhase !== 'done' && (
        <PortfolioLoader progress={loadProgress} phase={loaderPhase} />
      )}

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onSelectSection={scrollToSection}
        onTriggerSparkles={handleTriggerSparkles}
      />

      <SparkleShower ref={sparkleShowerRef} />

      <main
        ref={mainRef}
        data-loader-paused={animationsPaused ? 'true' : undefined}
        className="relative"
      >
        <AmbientBackdrop paused={animationsPaused} theme={theme} />
        <HeroSection
          onViewProjects={handleViewProjects}
          onContactMe={handleOpenContact}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onOpenAllProjects={handleOpenProjectsModal} />
        <InterestsSection />
        <ConnectSection onOpenContact={handleOpenContact} />
      </main>

      <Footer />

      <Suspense fallback={null}>
        {hasOpenedProjects && (
          <ProjectsCvModal
            open={projectsModalOpen}
            initialProjectId={selectedProjectId}
            onClose={handleCloseProjectsModal}
          />
        )}
        {hasOpenedContact && (
          <ContactModal
            open={contactModalOpen}
            onClose={handleCloseContact}
          />
        )}
      </Suspense>
    </div>
  )
}
