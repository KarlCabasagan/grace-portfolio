import { useCallback, useEffect, useRef } from 'react'

let sharedObserver: IntersectionObserver | null = null

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.toggleAttribute('data-anim-paused', !entry.isIntersecting)
        }
      },
      { rootMargin: '160px 0px 160px 0px', threshold: 0 },
    )
  }
  return sharedObserver
}

export function useSectionInView(initialInView = false) {
  const elementRef = useRef<HTMLElement | null>(null)

  const ref = useCallback(
    (node: HTMLElement | null) => {
      const observer = getSharedObserver()
      if (elementRef.current && observer) {
        observer.unobserve(elementRef.current)
      }
      elementRef.current = node
      if (node) {
        if (observer) {
          node.toggleAttribute('data-anim-paused', !initialInView)
          observer.observe(node)
        } else {
          node.removeAttribute('data-anim-paused')
        }
      }
    },
    [initialInView],
  )

  useEffect(() => {
    return () => {
      const observer = getSharedObserver()
      if (elementRef.current && observer) {
        observer.unobserve(elementRef.current)
        elementRef.current = null
      }
    }
  }, [])

  return ref
}
