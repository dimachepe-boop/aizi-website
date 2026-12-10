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
      {/* Hero — тёмная секция с динамикой */}
      <section className="section-dark min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
        {/* Декоративные элементы */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-8 tracking-widest uppercase animate-fade-up">
              ИИ-платформа для бизнеса
            </p>

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-none mb-8 animate-fade-up delay-1">
              <span className="text-white">Aizi</span>
              <br />
              <span className="accent-gradient">Digital</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-up delay-2">
              Готовые B2B-решения для автоматизации процессов.
              <br />
              Практическое обучение работе с искусственным интеллектом.
            </p>

            <div className="flex flex-wrap justify-center gap-4 animate-fade-up delay-3">
              <Link href="/hub" className="btn-white inline-flex items-center gap-2 text-sm font-medium px-8 py-4">
                Aizi Hub
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link href="/lab" className="btn-outline inline-flex items-center gap-2 text-sm font-medium px-8 py-4">
                Aizi Lab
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

      {/* Продукты — тёмная секция с карточками */}
      <section className="section-dark py-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20 scroll-reveal">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-white">
              Продукты
            </h2>
            <p className="text-gray-500 text-lg">Два направления платформы</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Link href="/hub" className="card-dark group p-10 md:p-14 scroll-reveal">
              <div className="text-6xl mb-8 animate-float">🏢</div>
              <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                Aizi Hub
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

            <Link href="/lab" className="card-dark group p-10 md:p-14 scroll-reveal delay-1">
              <div className="text-6xl mb-8 animate-float" style={{ animationDelay: '0.5s' }}>🎓</div>
              <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors">
                Aizi Lab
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

      {/* ROI и Блог — светлая секция */}
      <section className="section-light py-32 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-6">
            <Link href="/calculator" className="card-light group flex items-center justify-between p-8 scroll-reveal">
              <div className="flex items-center gap-4">
                <span className="text-4xl">🧮</span>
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
                <span className="text-4xl">📚</span>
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

      {/* Форма связи — тёмная секция с градиентом */}
      <section id="contact" className="section-dark py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="container mx-auto max-w-md relative z-10">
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
