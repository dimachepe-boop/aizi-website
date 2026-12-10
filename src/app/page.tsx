'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import EmailForm from '@/components/EmailForm'

export default function Home() {
  // Анимация появления при скролле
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
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero — как у VANTA: минимализм, крупный текст, много воздуха */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            {/* Маленький лейбл сверху */}
            <p className="text-sm text-gray-500 mb-8 tracking-widest uppercase animate-fade-in">
              ИИ-платформа для бизнеса
            </p>

            {/* Огромный заголовок */}
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-none mb-8 animate-fade-up delay-1">
              <span className="text-white">Aizi</span>
            </h1>

            {/* Подзаголовок */}
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-up delay-2">
              Готовые B2B-решения для автоматизации процессов.
              <br />
              Практическое обучение работе с искусственным интеллектом.
            </p>

            {/* Кнопки — минималистичные */}
            <div className="flex flex-wrap justify-center gap-4 animate-fade-up delay-3">
              <Link 
                href="/hub"
                className="btn-primary inline-flex items-center gap-2 text-sm font-medium px-8 py-4"
              >
                Aizi Hub
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>

              <Link 
                href="/lab"
                className="btn-secondary inline-flex items-center gap-2 text-sm font-medium px-8 py-4"
              >
                Aizi Lab
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Статистика — минимальная */}
      <section className="py-32 px-6 border-t border-[#1a1a1a]">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-3 gap-8">
            <div className="text-center scroll-reveal">
              <div className="text-5xl md:text-6xl font-bold text-white mb-3">35%</div>
              <div className="text-sm text-gray-500">Рост эффективности</div>
            </div>
            <div className="text-center scroll-reveal delay-1">
              <div className="text-5xl md:text-6xl font-bold text-white mb-3">24/7</div>
              <div className="text-sm text-gray-500">Поддержка</div>
            </div>
            <div className="text-center scroll-reveal delay-2">
              <div className="text-5xl md:text-6xl font-bold text-white mb-3">100%</div>
              <div className="text-sm text-gray-500">Локально</div>
            </div>
          </div>
        </div>
      </section>

      {/* Продукты — минималистичные */}
      <section className="py-32 px-6 border-t border-[#1a1a1a]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Продукты
            </h2>
            <p className="text-gray-500">
              Два направления платформы
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Aizi Hub */}
            <Link 
              href="/hub" 
              className="card group p-10 md:p-14 scroll-reveal"
            >
              <div className="text-5xl mb-8">🏢</div>
              <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-gray-300 transition-colors">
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

            {/* Aizi Lab */}
            <Link 
              href="/lab" 
              className="card group p-10 md:p-14 scroll-reveal delay-1"
            >
              <div className="text-5xl mb-8">🎓</div>
              <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-gray-300 transition-colors">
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

      {/* ROI и Блог — минимальные ссылки */}
      <section className="py-32 px-6 border-t border-[#1a1a1a]">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-4">
            <Link 
              href="/calculator"
              className="card group flex items-center justify-between p-8 scroll-reveal"
            >
              <div className="flex items-center gap-4">
                <span className="text-3xl">🧮</span>
                <div>
                  <h3 className="text-white font-medium text-lg">Рассчитать ROI</h3>
                  <p className="text-gray-500 text-sm">Экономия от автоматизации</p>
                </div>
              </div>
              <svg className="w-6 h-6 text-gray-600 group-hover:text-white group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            <Link 
              href="/blog"
              className="card group flex items-center justify-between p-8 scroll-reveal delay-1"
            >
              <div className="flex items-center gap-4">
                <span className="text-3xl">📚</span>
                <div>
                  <h3 className="text-white font-medium text-lg">Блог</h3>
                  <p className="text-gray-500 text-sm">Статьи о внедрении ИИ</p>
                </div>
              </div>
              <svg className="w-6 h-6 text-gray-600 group-hover:text-white group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Форма связи — минималистичная */}
      <section id="contact" className="py-32 px-6 border-t border-[#1a1a1a]">
        <div className="container mx-auto max-w-md">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="text-4xl font-bold text-white mb-4">
              Связаться
            </h2>
            <p className="text-gray-500">
              Ответим в течение часа
            </p>
          </div>

          <div className="card p-10 scroll-reveal delay-1">
            <EmailForm 
              source="general"
              title=""
              description=""
              buttonText="Отправить"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
