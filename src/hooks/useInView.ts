import { useEffect, useRef, useState } from 'react'

interface UseInViewOptions {
  threshold?: number
  rootMargin?: string
}

export function useInView<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.24,
  rootMargin = '0px 0px -120px 0px',
}: UseInViewOptions = {}) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const isMobile =
      typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches
    const effectiveThreshold = isMobile ? Math.min(threshold, 0.06) : threshold
    const effectiveMargin = isMobile ? '0px 0px -36px 0px' : rootMargin

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true)
            observer.disconnect()
            break
          }
        }
      },
      { threshold: effectiveThreshold, rootMargin: effectiveMargin },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return { ref, inView }
}
