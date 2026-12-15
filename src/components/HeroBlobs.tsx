'use client'

import { useEffect, useRef } from 'react'

export default function HeroBlobs({ intensity = 1 }: { intensity?: number }) {
  const blob1 = useRef<HTMLDivElement>(null)
  const blob2 = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    let tx = 0, ty = 0, cx = 0, cy = 0
    const onMove = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2
      ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const loop = () => {
      cx += (tx - cx) * 0.06
      cy += (ty - cy) * 0.06
      if (blob1.current) blob1.current.style.transform = `translate(${cx * 30 * intensity}px, ${cy * 20 * intensity}px)`
      if (blob2.current) blob2.current.style.transform = `translate(${cx * -40 * intensity}px, ${cy * -25 * intensity}px)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [intensity])

  return (
    <>
      <div ref={blob1} className="absolute -top-32 -left-24 pointer-events-none will-change-transform">
        <div className="hero-blob w-[480px] h-[480px] bg-ORANGE-500/15" style={{ animation: 'blob-drift 16s ease-in-out infinite' }} />
      </div>
      <div ref={blob2} className="absolute bottom-0 right-0 pointer-events-none will-change-transform">
        <div className="hero-blob w-[420px] h-[420px] bg-ORANGE-500/10" style={{ animation: 'blob-drift 20s ease-in-out infinite reverse' }} />
      </div>
    </>
  )
}
