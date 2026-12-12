import { describe, it, expect } from 'vitest'
import {
  filterProjectsByCategory,
  getFeaturedProjects,
  getPrimaryProjectLink,
  getProjectCategoryCounts,
  getProjectLinks,
  buildMailtoHref,
  isScrollSpyLocked,
  resolveActiveSection,
  resolveInitialTheme,
} from '../portfolioUtils'
import { NAV_ITEMS, PROJECTS } from '../../data/portfolio'

describe('portfolioUtils', () => {
  describe('getFeaturedProjects', () => {
    it('returns exactly the 3 requested featured projects with WebP thumbnails', () => {
      const featured = getFeaturedProjects(PROJECTS)
      expect(featured).toHaveLength(3)
      expect(featured.map((p) => p.id)).toEqual([
        'mp3-player',
        'contribution-tracker',
        'rt-thread-oven',
      ])
      expect(featured.every((p) => Boolean(p.image?.endsWith('.webp')))).toBe(true)
    })
  })

  describe('filterProjectsByCategory', () => {
    it('returns all 17 unique projects when category is "all"', () => {
      const all = filterProjectsByCategory(PROJECTS, 'all')
      expect(all).toHaveLength(17)
      expect(new Set(all.map((p) => p.id)).size).toBe(17)
    })

    it('filters strictly to Embedded & Hardware projects', () => {
      const embedded = filterProjectsByCategory(PROJECTS, 'embedded')
      expect(embedded).toHaveLength(8)
      expect(embedded.every((p) => p.category === 'embedded')).toBe(true)
    })

    it('filters strictly to IoT & Edge AI and Web & Mobile categories', () => {
      const iotAi = filterProjectsByCategory(PROJECTS, 'iot-ai')
      expect(iotAi).toHaveLength(5)
      expect(iotAi.every((p) => p.category === 'iot-ai')).toBe(true)

      const webMobile = filterProjectsByCategory(PROJECTS, 'web-mobile')
      expect(webMobile.map((p) => p.id)).toEqual([
        'contribution-tracker',
        'campuslink',
        'digistamp',
        'qr-attendance-laravel',
      ])
    })
  })

  describe('getProjectCategoryCounts', () => {
    it('computes dynamic counts that sum to total projects', () => {
      const counts = getProjectCategoryCounts(PROJECTS)
      expect(counts).toEqual({
        all: 17,
        embedded: 8,
        'iot-ai': 5,
        'web-mobile': 4,
      })
      expect(counts.embedded + counts['iot-ai'] + counts['web-mobile']).toBe(counts.all)
    })
  })

  describe('getProjectLinks and getPrimaryProjectLink', () => {
    it('collects all defined external links in priority order', () => {
      const cts = PROJECTS.find((p) => p.id === 'contribution-tracker')!
      expect(getProjectLinks(cts)).toEqual([
        { href: 'https://ccs-cts.netlify.app/', label: 'Live App' },
        {
          href: 'https://github.com/MaryGraceSoronio/ccs-contribution-tracker-system.git',
          label: 'GitHub',
        },
      ])
      expect(getPrimaryProjectLink(cts)).toEqual({
        href: 'https://ccs-cts.netlify.app/',
        label: 'Live App',
      })

      const mp3 = PROJECTS.find((p) => p.id === 'mp3-player')!
      expect(getPrimaryProjectLink(mp3)).toEqual({
        href: 'https://github.com/MaryGraceSoronio/bca182-laboratory2-mp3-player.git',
        label: 'GitHub',
      })

      const robot = PROJECTS.find((p) => p.id === 'line-following-robot')!
      expect(getProjectLinks(robot)).toEqual([])
      expect(getPrimaryProjectLink(robot)).toBeNull()
    })
  })

  describe('buildMailtoHref', () => {
    it('builds an encoded mailto URL when name, valid email, and message are provided', () => {
      const res = buildMailtoHref({
        to: 'marygrace.soronio@g.msuiit.edu.ph',
        name: '  Alex Rivera  ',
        email: 'alex@example.com',
        message: 'Hi Grace! Interested in your ESP32 work.',
      })
      expect(res.ok).toBe(true)
      if (res.ok) {
        expect(res.href).toContain('mailto:marygrace.soronio@g.msuiit.edu.ph?')
        expect(res.href).toContain('subject=Portfolio%20Message%20from%20Alex%20Rivera')
        expect(res.href).toContain('alex%40example.com')
      }
    })

    it('rejects invalid email or empty message cleanly', () => {
      const badEmail = buildMailtoHref({
        to: 'marygrace.soronio@g.msuiit.edu.ph',
        name: 'Alex',
        email: 'not-an-email',
        message: 'Hello',
      })
      expect(badEmail.ok).toBe(false)

      const emptyMsg = buildMailtoHref({
        to: 'marygrace.soronio@g.msuiit.edu.ph',
        name: 'Alex',
        email: 'alex@example.com',
        message: '   ',
      })
      expect(emptyMsg.ok).toBe(false)
    })
  })

  describe('resolveActiveSection', () => {
    const offsets = [
      { id: 'home' as const, top: 0 },
      { id: 'about' as const, top: 480 },
      { id: 'skills' as const, top: 740 },
      { id: 'projects' as const, top: 900 },
      { id: 'interests' as const, top: 1150 },
      { id: 'contact' as const, top: 1320 },
    ]

    it('returns "home" at the top of the page', () => {
      expect(resolveActiveSection(offsets, 0, 800, 1536)).toBe('home')
    })

    it('picks the section currently crossed by the reading anchor', () => {
      expect(resolveActiveSection(offsets, 580, 800, 2200)).toBe('skills')
      expect(resolveActiveSection(offsets, 780, 800, 2200)).toBe('projects')
    })

    it('clamps to the last section when scrolled to the bottom of the page', () => {
      expect(resolveActiveSection(offsets, 736, 800, 1536)).toBe('contact')
    })
  })

  describe('NAV_ITEMS', () => {
    it('matches the vertical section order on the page with skills before projects', () => {
      expect(NAV_ITEMS.map((item) => item.id)).toEqual([
        'home',
        'about',
        'skills',
        'projects',
        'interests',
        'contact',
      ])
    })
  })

  describe('resolveInitialTheme', () => {
    it('defaults to dark Kuromi mode when storage is null or invalid', () => {
      expect(resolveInitialTheme(null)).toBe('dark')
      expect(resolveInitialTheme('purple')).toBe('dark')
    })

    it('preserves valid stored theme modes', () => {
      expect(resolveInitialTheme('pastel')).toBe('pastel')
      expect(resolveInitialTheme('dark')).toBe('dark')
    })
  })

  describe('isScrollSpyLocked', () => {
    it('returns false when lock is null', () => {
      expect(isScrollSpyLocked(null, 1000)).toBe(false)
    })

    it('returns true while now is strictly before expiresAt', () => {
      expect(isScrollSpyLocked({ target: 'projects', expiresAt: 1500 }, 1499)).toBe(true)
    })

    it('returns false once now reaches or passes expiresAt', () => {
      expect(isScrollSpyLocked({ target: 'projects', expiresAt: 1500 }, 1500)).toBe(false)
      expect(isScrollSpyLocked({ target: 'projects', expiresAt: 1500 }, 1800)).toBe(false)
    })
  })
})
