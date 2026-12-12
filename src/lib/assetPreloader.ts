export const PORTFOLIO_PRELOAD_ASSETS: readonly string[] = [
  '/assets/backdrops/silk-dark.webp',
  '/assets/backdrops/silk-pastel.webp',
  '/assets/backdrops/hero-collage-bleed.webp',
  '/assets/backdrops/hero-room.webp',
  '/assets/backdrops/manga-collage.webp',
  '/assets/portraits/hero-grace.webp',
  '/assets/portraits/about-grace.webp',
  '/assets/projects/mp3-player.webp',
  '/assets/projects/contribution-tracker.webp',
  '/assets/projects/rt-thread-oven.webp',
  '/assets/interests/gaming.webp',
  '/assets/interests/manga.webp',
  '/assets/interests/kuromi.webp',
  '/assets/interests/iot.webp',
  '/assets/interests/momonga.webp',
  '/assets/interests/collecting.webp',
  '/assets/stickers/pixel-heart.webp',
  '/assets/stickers/bow-outline-purple.webp',
  '/assets/stickers/kuromi-headphones.webp',
  '/assets/stickers/kuromi-hug-bear-wink.webp',
  '/assets/stickers/kuromi-peek-wink.webp',
  '/assets/stickers/kuromi-hug-plush-sitting.webp',
  '/assets/stickers/bow-lavender.webp',
  '/assets/stickers/stacked-books.webp',
  '/assets/stickers/kuromi-thinking.webp',
  '/assets/stickers/kuromi-hug-plush-big.webp',
]

export function computePreloadProgress(loaded: number, total: number): number {
  if (total <= 0) return 1
  return Math.min(1, Math.max(0, loaded / total))
}

export interface PreloadAssetsOptions {
  onProgress?: (progress: number, loaded: number, total: number) => void
  timeoutMs?: number
  waitForFonts?: boolean
  loadImage?: (url: string) => Promise<void>
  fontsReady?: Promise<unknown>
}

export interface PreloadAssetsResult {
  loaded: number
  total: number
  timedOut: boolean
}

function defaultLoadImage(url: string): Promise<void> {
  if (typeof Image === 'undefined') {
    return Promise.resolve()
  }
  return new Promise((resolve) => {
    const img = new Image()
    let settled = false
    const done = () => {
      if (settled) return
      settled = true
      resolve()
    }
    const finishAfterDecode = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => undefined).finally(done)
      } else {
        done()
      }
    }
    img.onload = finishAfterDecode
    img.onerror = done
    img.src = url
    if (img.complete) {
      finishAfterDecode()
    }
  })
}

export function preloadPortfolioAssets(
  urls: readonly string[],
  options: PreloadAssetsOptions = {},
): Promise<PreloadAssetsResult> {
  const {
    onProgress,
    timeoutMs = 4500,
    waitForFonts = true,
    loadImage = defaultLoadImage,
    fontsReady,
  } = options

  const fontPromise = waitForFonts
    ? fontsReady ?? (typeof document !== 'undefined' ? document.fonts?.ready : undefined)
    : undefined

  const total = urls.length + (fontPromise ? 1 : 0)
  if (total === 0) {
    onProgress?.(1, 0, 0)
    return Promise.resolve({ loaded: 0, total: 0, timedOut: false })
  }

  return new Promise((resolve) => {
    let settled = false
    let loaded = 0
    let timeoutId: ReturnType<typeof setTimeout> | null = null

    const markOneSettled = () => {
      if (settled) return
      loaded += 1
      onProgress?.(computePreloadProgress(loaded, total), loaded, total)
    }

    if (timeoutMs > 0) {
      timeoutId = setTimeout(() => {
        if (settled) return
        settled = true
        onProgress?.(1, total, total)
        resolve({ loaded, total, timedOut: true })
      }, timeoutMs)
    }

    const tasks: Promise<void>[] = urls.map((url) =>
      loadImage(url)
        .catch(() => undefined)
        .then(markOneSettled),
    )

    if (fontPromise) {
      tasks.push(
        Promise.resolve(fontPromise)
          .catch(() => undefined)
          .then(markOneSettled),
      )
    }

    Promise.all(tasks).then(() => {
      if (settled) return
      settled = true
      if (timeoutId !== null) {
        clearTimeout(timeoutId)
      }
      resolve({ loaded, total, timedOut: false })
    })
  })
}
