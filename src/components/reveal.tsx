import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

const IO_SUPPORTED = typeof IntersectionObserver !== 'undefined'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

/**
 * 滚动进入视口时淡入上移。用 IntersectionObserver + CSS 过渡实现，
 * 不引入动画库；`prefers-reduced-motion` 由样式表统一降级。
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(!IO_SUPPORTED)

  useEffect(() => {
    const node = ref.current
    if (!node || !IO_SUPPORTED) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn('reveal', shown && 'reveal-in', className)}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  )
}
