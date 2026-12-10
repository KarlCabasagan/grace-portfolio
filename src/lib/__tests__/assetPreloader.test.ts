import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  PORTFOLIO_PRELOAD_ASSETS,
  computePreloadProgress,
  preloadPortfolioAssets,
} from '../assetPreloader'

describe('assetPreloader', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  describe('PORTFOLIO_PRELOAD_ASSETS', () => {
    it('contains unique WebP asset paths and no legacy PNG paths', () => {
      expect(PORTFOLIO_PRELOAD_ASSETS.length).toBeGreaterThanOrEqual(24)
      expect(new Set(PORTFOLIO_PRELOAD_ASSETS).size).toBe(
        PORTFOLIO_PRELOAD_ASSETS.length,
      )
      expect(PORTFOLIO_PRELOAD_ASSETS.every((url) => url.endsWith('.webp'))).toBe(true)
    })
  })

  describe('computePreloadProgress', () => {
    it('returns 1 when total is zero or negative', () => {
      expect(computePreloadProgress(0, 0)).toBe(1)
      expect(computePreloadProgress(0, -3)).toBe(1)
    })

    it('computes fractional progress and clamps between 0 and 1', () => {
      expect(computePreloadProgress(3, 6)).toBe(0.5)
      expect(computePreloadProgress(-2, 5)).toBe(0)
      expect(computePreloadProgress(10, 4)).toBe(1)
    })
  })

  describe('preloadPortfolioAssets', () => {
    it('fires monotonic onProgress updates up to 1 as assets settle', async () => {
      const urls = ['/a.webp', '/b.webp', '/c.webp']
      const progressEvents: number[] = []
      const resolvers: Array<() => void> = []

      const loadImage = vi.fn(
        () =>
          new Promise<void>((resolve) => {
            resolvers.push(resolve)
          }),
      )

      const promise = preloadPortfolioAssets(urls, {
        waitForFonts: false,
        loadImage,
        onProgress: (p) => progressEvents.push(p),
      })

      expect(loadImage).toHaveBeenCalledTimes(3)

      resolvers[0]()
      await Promise.resolve()
      resolvers[1]()
      await Promise.resolve()
      resolvers[2]()

      const result = await promise
      expect(result).toEqual({ loaded: 3, total: 3, timedOut: false })
      expect(progressEvents).toEqual([1 / 3, 2 / 3, 1])
    })

    it('reaches 100% and resolves cleanly even when an asset fails to load', async () => {
      const urls = ['/ok.webp', '/broken.webp']
      const progressEvents: number[] = []

      const loadImage = vi.fn((url: string) =>
        url === '/broken.webp' ? Promise.reject(new Error('404')) : Promise.resolve(),
      )

      const result = await preloadPortfolioAssets(urls, {
        waitForFonts: false,
        loadImage,
        onProgress: (p) => progressEvents.push(p),
      })

      expect(result).toEqual({ loaded: 2, total: 2, timedOut: false })
      expect(progressEvents[progressEvents.length - 1]).toBe(1)
    })

    it('counts font readiness as an additional progress item when enabled', async () => {
      let resolveFonts!: () => void
      const fontsReady = new Promise<void>((resolve) => {
        resolveFonts = resolve
      })
      const progressEvents: number[] = []

      const promise = preloadPortfolioAssets(['/hero.webp'], {
        waitForFonts: true,
        fontsReady,
        loadImage: () => Promise.resolve(),
        onProgress: (p) => progressEvents.push(p),
      })

      await Promise.resolve()
      await Promise.resolve()
      expect(progressEvents).toEqual([0.5])

      resolveFonts()
      const result = await promise
      expect(result).toEqual({ loaded: 2, total: 2, timedOut: false })
      expect(progressEvents).toEqual([0.5, 1])
    })

    it('resolves with timedOut: true when timeoutMs elapses before all assets settle', async () => {
      vi.useFakeTimers()
      const progressEvents: number[] = []

      const promise = preloadPortfolioAssets(['/hang.webp'], {
        waitForFonts: false,
        timeoutMs: 4500,
        loadImage: () => new Promise<void>(() => {}),
        onProgress: (p) => progressEvents.push(p),
      })

      await vi.advanceTimersByTimeAsync(4500)
      const result = await promise
      expect(result.timedOut).toBe(true)
      expect(progressEvents[progressEvents.length - 1]).toBe(1)
    })
  })
})
