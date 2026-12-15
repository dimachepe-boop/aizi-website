'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import EmailForm from '@/components/EmailForm'
import Decor from '@/components/Decor'
import CountUp from '@/components/CountUp'

export default function Home() {
  const blob1 = useRef<HTMLDivElement>(null)
  const blob2 = useRef<HTMLDivElement>(null)
  const progress = useRef<HTMLDivElement>(null)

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
      if (blob1.current) blob1.current.style.transform = `translate(${cx * 30}px, ${cy * 20}px)`
      if (blob2.current) blob2.current.style.transform = `translate(${cx * -40}px, ${cy * -25}px)`
      raf = requestAnimationFrame(loop)
    }
    const onScroll = () => {
      const h = document.documentElement
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight)
      if (progress.current) progress.current.style.width = (p * 100).toFixed(2) + '%'
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('scroll', onScroll, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('.scroll-reveal').forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen">
      <div ref={progress} className="scroll-progress" />
      {/* Hero — тёмный */}
      <section className="section-dark min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
        <Decor variant="white" />
        <div ref={blob1} className="absolute -top-32 -left-24 pointer-events-none will-change-transform">
          <div className="hero-blob w-[480px] h-[480px] bg-ORANGE-500/15" style={{ animation: 'blob-drift 16s ease-in-out infinite' }} />
        </div>
        <div ref={blob2} className="absolute bottom-0 right-0 pointer-events-none will-change-transform">
          <div className="hero-blob w-[420px] h-[420px] bg-ORANGE-500/10" style={{ animation: 'blob-drift 20s ease-in-out infinite reverse' }} />
        </div>
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-8 tracking-widest uppercase animate-fade-up">
              ИИ-платформа для бизнеса
            </p>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-none mb-8" aria-label="AIzi">
              {'AIzi'.split('').map((ch, i) => (
                <span key={i} className="hero-letter text-white" style={{ animationDelay: `${0.15 + i * 0.09}s` }}>{ch}</span>
              ))}
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-up delay-2">
              Готовые B2B-решения для автоматизации процессов.
              <br />
              Практическое обучение работе с искусственным интеллектом.
            </p>
            <div className="flex flex-wrap justify-center gap-4 animate-fade-up delay-3">
              <Link href="/hub" className="btn-primary inline-flex items-center gap-2 text-sm font-medium px-8 py-4">
                AIzi Hub
              </Link>
              <Link href="/lab" className="btn-primary inline-flex items-center gap-2 text-sm font-medium px-8 py-4">
                AIzi Lab
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* Бегущая лента */}
      <section className="bg-black border-y border-white/10 py-5 overflow-hidden">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-8 pr-8 whitespace-nowrap" aria-hidden={copy === 1}>
              {['Затраты', 'Прибыль', 'Аренда', 'Команда', 'Задачи', 'ИИ-аналитика', 'Автоматизация', 'Отчёты'].map((w, i) => (
                <span key={i} className="flex items-center gap-8 text-sm tracking-widest uppercase text-gray-600">
                  {w}
                  <span className="w-1.5 h-1.5 rounded-full bg-ORANGE-500 inline-block"></span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Статистика — светлая */}
      <section className="section-light py-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-3 gap-8">
            <div className="text-center scroll-reveal">
              <CountUp end={35} suffix="%" className="text-5xl md:text-6xl font-bold text-black mb-3" />
              <div className="text-sm text-gray-500">Рост эффективности</div>
            </div>
            <div className="text-center scroll-reveal delay-1">
              <div className="text-5xl md:text-6xl font-bold text-black mb-3">24/7</div>
              <div className="text-sm text-gray-500">Поддержка</div>
            </div>
            <div className="text-center scroll-reveal delay-2">
              <CountUp end={100} suffix="%" duration={2} className="text-5xl md:text-6xl font-bold text-black mb-3" />
              <div className="text-sm text-gray-500">Локально</div>
            </div>
          </div>
        </div>
      </section>

      {/* Продукты — светлая */}
      <section className="section-light py-32 px-6 bg-[#fafafa]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20 scroll-reveal">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-black">Продукты</h2>
            <p className="text-gray-500 text-lg">Два направления платформы</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Link href="/hub" className="card-light group p-10 md:p-14 scroll-reveal text-center bg-white">
              <h3 className="text-3xl font-bold text-black mb-4 group-hover:text-gray-600 transition-colors">AIzi Hub</h3>
              <p className="text-gray-500 text-lg mb-10 leading-relaxed">
                B2B-платформа для управления бизнесом. 
                6 модулей для автоматизации процессов.
              </p>
              <span className="inline-flex items-center justify-center gap-2 text-black text-sm font-medium group-hover:gap-4 transition-all">
                Подробнее
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
            <Link href="/lab" className="card-light group p-10 md:p-14 scroll-reveal delay-1 text-center bg-white">
              <h3 className="text-3xl font-bold text-black mb-4 group-hover:text-gray-600 transition-colors">AIzi Lab</h3>
              <p className="text-gray-500 text-lg mb-10 leading-relaxed">
                Практические курсы по работе с ИИ. 
                От основ до автоматизации процессов.
              </p>
              <span className="inline-flex items-center justify-center gap-2 text-black text-sm font-medium group-hover:gap-4 transition-all">
                Подробнее
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ROI и Блог — светлая */}
      <section className="section-light py-32 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-6">
            <Link href="/calculator" className="card-light group flex items-center justify-between p-8 scroll-reveal bg-white">
              <div className="text-center flex-1">
                <h3 className="text-black font-bold text-lg mb-1">Рассчитать ROI</h3>
                <p className="text-gray-500 text-sm">Экономия от автоматизации</p>
              </div>
              <svg className="w-6 h-6 text-gray-400 group-hover:text-black group-hover:translate-x-1 transition-all flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href="/blog" className="card-light group flex items-center justify-between p-8 scroll-reveal delay-1 bg-white">
              <div className="text-center flex-1">
                <h3 className="text-black font-bold text-lg mb-1">Блог</h3>
                <p className="text-gray-500 text-sm">Статьи о внедрении ИИ</p>
              </div>
              <svg className="w-6 h-6 text-gray-400 group-hover:text-black group-hover:translate-x-1 transition-all flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA — тёмный */}
      <section id="contact" className="section-dark py-32 px-6 relative overflow-hidden">
        <Decor variant="gray" position="bottom-left" />
        <div className="container mx-auto max-w-md relative z-10">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Связаться</h2>
            <p className="text-gray-500 text-lg">Ответим в течение часа</p>
          </div>
          <div className="card-dark p-10 scroll-reveal delay-1">
            <EmailForm source="general" title="" description="" buttonText="Отправить" />
          </div>
        </div>
      </section>
    </div>
  )
}
