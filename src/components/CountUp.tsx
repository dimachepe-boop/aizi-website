'use client'

import { useEffect, useRef, useState } from 'react'

export default function CountUp({ end, suffix = '', duration = 1.6, className = '' }: {
  end: number
  suffix?: string
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [val, setVal] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const p = Math.min((now - start) / (duration * 1000), 1)
          const eased = 1 - Math.pow(1 - p, 3)
          setVal(Math.round(end * eased))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      })
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [end, duration])

  return <div ref={ref} className={className}>{val}{suffix}</div>
}
