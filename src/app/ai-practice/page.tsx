'use client'

import { useEffect } from 'react'
import Link from 'next/link'

const TOPICS = [
  { id: '01-automation', title: 'Автоматизация рутины', subtitle: 'Освобождаем 15 часов в неделю', icon: '🎯' },
  { id: '02-analytics', title: 'Аналитика данных', subtitle: 'От 3 дней анализа к 5 минутам', icon: '📊' },
  { id: '03-content', title: 'Контент и маркетинг', subtitle: '20 вариантов текста за час', icon: '✍️' },
  { id: '04-development', title: 'Разработка и код', subtitle: 'Legacy-код за 2 дня вместо недели', icon: '💻' },
  { id: '05-learning', title: 'Обучение и развитие', subtitle: 'Тренировка на сложных клиентах без риска', icon: '🎓' },
  { id: '06-design', title: 'Дизайн и визуал', subtitle: 'Бренд-концепция за вечер', icon: '🎨' },
  { id: '07-customer-service', title: 'Клиентский сервис', subtitle: 'Ответ за 30 секунд вместо 4 часов', icon: '🎧' },
  { id: '08-finance', title: 'Финансы и учёт', subtitle: 'Закрытие месяца за 1 день вместо недели', icon: '💰' },
  { id: '09-wellness', title: 'Здоровье и wellness', subtitle: 'Персональный тренер за 5 долларов в месяц', icon: '💪' },
  { id: '10-lifestyle', title: 'Лайфстайл и быт', subtitle: 'Планирование путешествий за 10 минут', icon: '🌴' },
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
      <section className="section-dark py-32 px-6">
        <div className="container mx-auto max-w-6xl text-center">
          <p className="text-sm text-gray-500 mb-6 tracking-widest uppercase animate-fade-up">
            Практические материалы
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 animate-fade-up delay-1">
            ИИ на практике
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto animate-fade-up delay-2">
            10 тем, где искусственный интеллект уже экономит время и деньги. Реальные задачи, решения, результаты.
          </p>
        </div>
      </section>

      <section className="section-light py-32 px-6 bg-[#fafafa]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOPICS.map((topic, idx) => (
              <Link
                key={topic.id}
                href={`/ai-practice/${topic.id}`}
                className="card-light group p-8 scroll-reveal bg-white"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="text-4xl mb-4">{topic.icon}</div>
                <h3 className="text-xl font-bold text-black mb-2 group-hover:text-[#FF6B4A] transition-colors">
                  {topic.title}
                </h3>
                <p className="text-gray-500 text-sm">{topic.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
