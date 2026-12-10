import { describe, it, expect } from 'vitest'
import {
  filterProjectsByCategory,
  getFeaturedProjects,
  buildMailtoHref,
  isScrollSpyLocked,
  resolveActiveSection,
  resolveInitialTheme,
} from '../portfolioUtils'
import { NAV_ITEMS, PROJECTS } from '../../data/portfolio'

describe('portfolioUtils', () => {
  describe('getFeaturedProjects', () => {
    it('returns exactly the 3 featured projects matching the reference grid', () => {
      const featured = getFeaturedProjects(PROJECTS)
      expect(featured).toHaveLength(3)
      expect(featured.map((p) => p.id)).toEqual([
        'fermonitor',
        'contribution-tracker',
        'campuslink',
      ])
    })
  })

  describe('filterProjectsByCategory', () => {
    it('returns all 8 projects when category is "all"', () => {
      expect(filterProjectsByCategory(PROJECTS, 'all')).toHaveLength(8)
    })

    it('filters strictly to IoT / Embedded projects', () => {
      const iot = filterProjectsByCategory(PROJECTS, 'iot')
      expect(iot.length).toBe(6)
      expect(iot.every((p) => p.category === 'iot')).toBe(true)
    })

    it('filters strictly to web and mobile categories', () => {
      expect(filterProjectsByCategory(PROJECTS, 'web').map((p) => p.id)).toEqual([
        'contribution-tracker',
      ])
      expect(filterProjectsByCategory(PROJECTS, 'mobile').map((p) => p.id)).toEqual([
        'campuslink',
      ])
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
