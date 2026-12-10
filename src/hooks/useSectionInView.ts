import { useCallback, useEffect, useState } from 'react'

type VisibilityListener = (inView: boolean) => void

let sharedObserver: IntersectionObserver | null = null
const sectionListeners = new Map<Element, VisibilityListener>()

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const listener = sectionListeners.get(entry.target)
          if (listener) {
            listener(entry.isIntersecting)
          }
        }
      },
      { rootMargin: '160px 0px 160px 0px', threshold: 0 },
    )
  }
  return sharedObserver
}

export function useSectionInView(initialInView = false) {
  const [element, setElement] = useState<HTMLElement | null>(null)
  const [inView, setInView] = useState(initialInView)

  const ref = useCallback((node: HTMLElement | null) => {
    setElement(node)
  }, [])

  useEffect(() => {
    if (!element) return
    const observer = getSharedObserver()
    if (!observer) {
      setInView(true)
      return
    }
    sectionListeners.set(element, setInView)
    observer.observe(element)
    return () => {
      sectionListeners.delete(element)
      observer.unobserve(element)
    }
  }, [element])

  return { ref, inView }
}
