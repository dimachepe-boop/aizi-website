'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import HeroBlobs from '@/components/HeroBlobs'
import HeroTitle from '@/components/HeroTitle'

const TOPICS = [
  { id: '01-automation', title: 'Автоматизация рутины', subtitle: 'Освобождаем 15 часов в неделю', icon: '🎯', color: 'from-blue-500 to-cyan-500', before: '15 часов', after: '2 часа', savings: '87%' },
  { id: '02-analytics', title: 'Аналитика данных', subtitle: 'От 3 дней анализа к 5 минутам', icon: '📊', color: 'from-purple-500 to-pink-500', before: '3 дня', after: '5 мин', savings: '99%' },
  { id: '03-content', title: 'Контент и маркетинг', subtitle: '20 вариантов текста за час', icon: '✍️', color: 'from-green-500 to-emerald-500', before: '8 часов', after: '1 час', savings: '88%' },
  { id: '04-development', title: 'Разработка и код', subtitle: 'Legacy-код за 2 дня вместо недели', icon: '💻', color: 'from-ORANGE-500 to-red-500', before: '7 дней', after: '2 дня', savings: '71%' },
  { id: '05-learning', title: 'Обучение и развитие', subtitle: 'Тренировка без риска', icon: '🎓', color: 'from-indigo-500 to-blue-500', before: '3 месяца', after: '2 недели', savings: '83%' },
  { id: '06-design', title: 'Дизайн и визуал', subtitle: 'Бренд-концепция за вечер', icon: '🎨', color: 'from-pink-500 to-rose-500', before: '1 неделя', after: '1 вечер', savings: '93%' },
  { id: '07-customer-service', title: 'Клиентский сервис', subtitle: 'Ответ за 30 секунд вместо 4 часов', icon: '🎧', color: 'from-teal-500 to-cyan-500', before: '4 часа', after: '30 сек', savings: '99%' },
  { id: '08-finance', title: 'Финансы и учёт', subtitle: 'Закрытие месяца за 1 день', icon: '💰', color: 'from-yellow-500 to-ORANGE-500', before: '7 дней', after: '1 день', savings: '86%' },
  { id: '09-wellness', title: 'Здоровье и wellness', subtitle: 'Персональный тренер за $5/мес', icon: '💪', color: 'from-red-500 to-pink-500', before: '$200/мес', after: '$5/мес', savings: '97%' },
  { id: '10-lifestyle', title: 'Лайфстайл и быт', subtitle: 'Планирование за 10 минут', icon: '🌴', color: 'from-cyan-500 to-blue-500', before: '3 часа', after: '10 мин', savings: '94%' },
]

export default function AIPracticePage() {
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
      {/* Hero */}
      <section className="section-dark py-32 px-6 relative overflow-hidden">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#FF6B4A]/10 rounded-full blur-3xl"></div>
        <HeroBlobs />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-6 tracking-widest uppercase animate-fade-up">
              Практические материалы
            </p>
            <HeroTitle segments={[{ text: 'ИИ на' }, { text: 'практике', color: '#FF6B4A' }]} className="text-5xl md:text-7xl font-bold tracking-tighter mb-6" ariaLabel="ИИ на практике" />
            <p className="text-lg text-gray-400 max-w-2xl mx-auto animate-fade-up delay-2">
              10 тем, где искусственный интеллект уже экономит время и деньги. 
              Реальные задачи, решения, результаты.
            </p>
          </div>
        </div>
      </section>

      {/* Темы — светлая секция с карточками */}
      <section className="section-light py-32 px-6 bg-[#fafafa]">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-8">
            {TOPICS.map((topic, idx) => (
              <Link
                key={topic.id}
                href={`/ai-practice/${topic.id}`}
                className="card-light group p-8 scroll-reveal bg-white hover:shadow-xl transition-all"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                {/* Иконка и заголовок */}
                <div className="flex items-start gap-4 mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-br ${topic.color} rounded-2xl flex items-center justify-center text-3xl flex-shrink-0`}>
                    {topic.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-black mb-2 group-hover:text-[#FF6B4A] transition-colors">
                      {topic.title}
                    </h3>
                    <p className="text-gray-500">{topic.subtitle}</p>
                  </div>
                </div>

                {/* Цифры до/после */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <div className="text-xs text-gray-400 uppercase">До</div>
                    <div className="text-lg font-bold text-red-500">{topic.before}</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <div className="text-xs text-gray-400 uppercase">После</div>
                    <div className="text-lg font-bold text-green-500">{topic.after}</div>
                  </div>
                  <div className="text-center p-3 bg-[#FF6B4A] rounded-xl">
                    <div className="text-xs text-white/80 uppercase">Экономия</div>
                    <div className="text-lg font-bold text-white">{topic.savings}</div>
                  </div>
                </div>

                {/* Стрелка */}
                <div className="flex items-center justify-end">
                  <span className="text-[#FF6B4A] font-medium group-hover:translate-x-2 transition-transform">
                    Смотреть кейс →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
