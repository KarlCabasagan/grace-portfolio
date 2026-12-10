import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { MotionConfig } from 'framer-motion'
import { NAV_ITEMS, type NavSectionId, type ThemeMode } from './data/portfolio'
import { resolveActiveSection, resolveInitialTheme } from './lib/portfolioUtils'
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
      setActiveSection(next)
    }

    updateScrollSpy()
    window.addEventListener('scroll', updateScrollSpy, { passive: true })
    window.addEventListener('resize', updateScrollSpy, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateScrollSpy)
      window.removeEventListener('resize', updateScrollSpy)
    }
  }, [])

  const scrollToSection = useCallback((id: NavSectionId) => {
    const target = document.getElementById(id)
    if (!target) return
    setActiveSection(id)
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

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
      <div className="relative min-h-screen w-full overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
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
