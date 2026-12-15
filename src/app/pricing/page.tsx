'use client'

import { useState, useEffect } from 'react'
import ContactModal from '@/components/ContactModal'
import HeroTitle from '@/components/HeroTitle'
import HeroBlobs from '@/components/HeroBlobs'

const PLANS = [
  { id: 'starter', name: 'Старт', description: 'До 20 сотрудников', features: ['1 модуль', 'До 5 пользователей', 'Базовая настройка', 'Excel интеграция', 'Email поддержка'] },
  { id: 'business', name: 'Бизнес', description: '20-100 сотрудников', features: ['Все 6 модулей', 'До 50 пользователей', 'Кастомная настройка', 'Интеграция с 1С', 'Выделенный менеджер', 'Обучение команды'] },
  { id: 'enterprise', name: 'Корпорация', description: '100+ сотрудников', features: ['Неограниченно', 'On-premise', 'Кастомная разработка', 'SLA 99.9%', 'Выделенная команда'] },
]

export default function PricingPage() {
  const [isContactOpen, setIsContactOpen] = useState(false)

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
      {/* Hero — тёмный */}
      <section className="section-dark py-32 px-6 relative overflow-hidden">
        <HeroBlobs />
        <div className="container mx-auto max-w-6xl text-center relative z-10">
          <p className="text-sm text-gray-500 mb-6 tracking-widest uppercase animate-fade-up">Тарифы</p>
          <HeroTitle segments={[{ text: 'Цены' }]} className="text-5xl md:text-7xl font-bold tracking-tighter mb-6" />
          <p className="text-lg text-gray-400 max-w-2xl mx-auto animate-fade-up delay-2">
            Три варианта для разного масштаба. Стоимость рассчитываем индивидуально.
          </p>
        </div>
      </section>

      {/* Тарифы — светлая секция */}
      <section className="section-light py-32 px-6 bg-[#fafafa]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((plan, idx) => (
              <div key={plan.id} className="card-light p-8 scroll-reveal text-center bg-white" style={{ animationDelay: `${idx * 0.1}s` }}>
                <h3 className="text-2xl font-bold text-black mb-2">{plan.name}</h3>
                <p className="text-gray-500 text-sm mb-8">{plan.description}</p>
                <ul className="space-y-3 mb-8 text-left">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => setIsContactOpen(true)}
                  className="block w-full btn-primary text-sm font-medium py-3 text-center"
                >
                  Связаться
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — тёмный */}
      <section className="section-dark py-24 px-6 text-center">
        <button 
          onClick={() => setIsContactOpen(true)}
          className="inline-flex items-center gap-2 btn-primary text-sm font-medium px-8 py-4 scroll-reveal"
        >
          Получить консультацию
        </button>
      </section>

      {/* Модальное окно */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  )
}
