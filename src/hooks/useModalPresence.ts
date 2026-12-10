import { useEffect, useState } from 'react'

export function useModalPresence(open: boolean, exitDurationMs = 200) {
  const [rendered, setRendered] = useState(open)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (open) {
      setRendered(true)
      const raf = window.requestAnimationFrame(() => {
        setVisible(true)
      })
      return () => window.cancelAnimationFrame(raf)
    }

    setVisible(false)
    const timer = window.setTimeout(() => {
      setRendered(false)
    }, exitDurationMs)
    return () => window.clearTimeout(timer)
  }, [open, exitDurationMs])

  return {
    rendered,
    state: visible ? ('open' as const) : ('closed' as const),
  }
}
