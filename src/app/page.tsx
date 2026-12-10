'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import EmailForm from '@/components/EmailForm'

export default function Home() {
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
      {/* Hero — тёмная секция */}
      <section className="section-dark min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-8 tracking-widest uppercase animate-fade-up">
              ИИ-платформа для бизнеса
            </p>

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-none mb-8 animate-fade-up delay-1">
              <span className="text-white">AIzi</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-up delay-2">
              Готовые B2B-решения для автоматизации процессов.
              <br />
              Практическое обучение работе с искусственным интеллектом.
            </p>

            <div className="flex flex-wrap justify-center gap-4 animate-fade-up delay-3">
              <Link href="/hub" className="btn-white inline-flex items-center gap-2 text-sm font-medium px-8 py-4">
                AIzi Hub
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link href="/lab" className="btn-outline inline-flex items-center gap-2 text-sm font-medium px-8 py-4">
                AIzi Lab
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Статистика — светлая секция */}
      <section className="section-light py-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-3 gap-8">
            <div className="text-center scroll-reveal">
              <div className="text-5xl md:text-6xl font-bold text-black mb-3">35%</div>
              <div className="text-sm text-gray-500">Рост эффективности</div>
            </div>
            <div className="text-center scroll-reveal delay-1">
              <div className="text-5xl md:text-6xl font-bold text-black mb-3">24/7</div>
              <div className="text-sm text-gray-500">Поддержка</div>
            </div>
            <div className="text-center scroll-reveal delay-2">
              <div className="text-5xl md:text-6xl font-bold text-black mb-3">100%</div>
              <div className="text-sm text-gray-500">Локально</div>
            </div>
          </div>
        </div>
      </section>

      {/* Продукты — тёмная секция с SVG иконками */}
      <section className="section-dark py-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20 scroll-reveal">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-white">
              Продукты
            </h2>
            <p className="text-gray-500 text-lg">Два направления платформы</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* AIzi Hub — SVG иконка вместо эмодзи */}
            <Link href="/hub" className="card-dark group p-10 md:p-14 scroll-reveal">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-gray-300 transition-colors">
                AIzi Hub
              </h3>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                B2B-платформа для управления бизнесом. 
                6 модулей для автоматизации процессов.
              </p>
              <span className="inline-flex items-center gap-2 text-white text-sm font-medium group-hover:gap-4 transition-all">
                Подробнее
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>

            {/* AIzi Lab — SVG иконка вместо эмодзи */}
            <Link href="/lab" className="card-dark group p-10 md:p-14 scroll-reveal delay-1">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-gray-300 transition-colors">
                AIzi Lab
              </h3>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                Практические курсы по работе с ИИ. 
                От основ до автоматизации процессов.
              </p>
              <span className="inline-flex items-center gap-2 text-white text-sm font-medium group-hover:gap-4 transition-all">
                Подробнее
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ROI и Блог — светлая секция с SVG иконками */}
      <section className="section-light py-32 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-6">
            <Link href="/calculator" className="card-light group flex items-center justify-between p-8 scroll-reveal">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-black/5 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-black font-bold text-lg">Рассчитать ROI</h3>
                  <p className="text-gray-500 text-sm">Экономия от автоматизации</p>
                </div>
              </div>
              <svg className="w-6 h-6 text-gray-400 group-hover:text-black group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            <Link href="/blog" className="card-light group flex items-center justify-between p-8 scroll-reveal delay-1">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-black/5 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-black font-bold text-lg">Блог</h3>
                  <p className="text-gray-500 text-sm">Статьи о внедрении ИИ</p>
                </div>
              </div>
              <svg className="w-6 h-6 text-gray-400 group-hover:text-black group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Форма связи — тёмная секция */}
      <section id="contact" className="section-dark py-32 px-6">
        <div className="container mx-auto max-w-md">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Связаться
            </h2>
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
