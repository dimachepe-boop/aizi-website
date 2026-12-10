'use client'

import { useEffect } from 'react'
import Link from 'next/link'

const PLANS = [
  { id: 'starter', name: 'Старт', description: 'До 20 сотрудников', features: ['1 модуль', 'До 5 пользователей', 'Базовая настройка', 'Excel интеграция', 'Email поддержка'], cta: 'Обсудить' },
  { id: 'business', name: 'Бизнес', description: '20-100 сотрудников', features: ['Все 6 модулей', 'До 50 пользователей', 'Кастомная настройка', 'Интеграция с 1С', 'Выделенный менеджер', 'Обучение команды'], cta: 'Обсудить' },
  { id: 'enterprise', name: 'Корпорация', description: '100+ сотрудников', features: ['Неограниченно', 'On-premise', 'Кастомная разработка', 'SLA 99.9%', 'Выделенная команда'], cta: 'Связаться' },
]

export default function PricingPage() {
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
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-20">
      <section className="py-32 px-6">
        <div className="container mx-auto max-w-6xl text-center">
          <p className="text-sm text-gray-500 mb-6 tracking-widest uppercase animate-fade-in">Тарифы</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 animate-fade-up delay-1">Цены</h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto animate-fade-up delay-2">
            Три варианта для разного масштаба. Стоимость рассчитываем индивидуально.
          </p>
        </div>
      </section>

      <section className="py-32 px-6 border-t border-[#1a1a1a]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((plan, idx) => (
              <div key={plan.id} className="card p-8 scroll-reveal" style={{ animationDelay: `${idx * 0.1}s` }}>
                <h3 className="text-2xl font-bold text-white mb-2 text-center">{plan.name}</h3>
                <p className="text-gray-500 text-sm mb-8 text-center">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-gray-400">
                      <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/#contact" className="block w-full text-center bg-white text-black text-sm font-medium py-3 rounded-full hover:bg-gray-200 transition-all">
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 border-t border-[#1a1a1a] text-center">
        <Link href="/#contact" className="inline-flex items-center gap-2 bg-white text-black text-sm font-medium px-8 py-4 rounded-full hover:bg-gray-200 transition-all scroll-reveal">
          Получить консультацию
        </Link>
      </section>
    </div>
  )
}
