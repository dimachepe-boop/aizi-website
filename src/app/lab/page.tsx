'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import EmailForm from '@/components/EmailForm'

const COURSES = [
  { id: 'basics', title: 'Основы ИИ', description: 'Базовый курс по работе с нейросетями', level: 'Начальный', duration: '2 недели', icon: '🎯' },
  { id: 'prompts', title: 'Промпт-инжиниринг', description: 'Эффективное общение с ИИ', level: 'Средний', duration: '1 неделя', icon: '✍️' },
  { id: 'automation', title: 'Автоматизация', description: 'Автоматические процессы с ИИ', level: 'Продвинутый', duration: '3 недели', icon: '⚡' },
]

const AUDIENCE = [
  { icon: '💼', title: 'Менеджеры', desc: 'Автоматизация отчетности' },
  { icon: '🎨', title: 'Креативщики', desc: 'Генерация идей' },
  { icon: '📊', title: 'Аналитики', desc: 'Работа с данными' },
  { icon: '🚀', title: 'Предприниматели', desc: 'Внедрение ИИ' },
]

export default function LabPage() {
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
      {/* Hero */}
      <section className="py-32 px-6">
        <div className="container mx-auto max-w-6xl text-center">
          <p className="text-sm text-gray-500 mb-6 tracking-widest uppercase animate-fade-in">
            Обучение
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 animate-fade-up delay-1">
            AIzi Lab
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto animate-fade-up delay-2">
            Практические курсы по работе с искусственным интеллектом. Без воды — только рабочие инструменты.
          </p>
        </div>
      </section>

      {/* Курсы */}
      <section className="py-32 px-6 border-t border-[#1a1a1a]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Курсы</h2>
            <p className="text-gray-500">Программы обучения</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {COURSES.map((course, idx) => (
              <div key={course.id} className="card group p-8 scroll-reveal" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="text-4xl mb-6">{course.icon}</div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs px-3 py-1 bg-[#1a1a1a] text-gray-400 rounded-full">{course.level}</span>
                  <span className="text-xs text-gray-600">{course.duration}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{course.title}</h3>
                <p className="text-gray-500 text-sm mb-6">{course.description}</p>
                <button className="w-full bg-white text-black text-sm font-medium py-3 rounded-full hover:bg-gray-200 transition-all">
                  Узнать больше
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Для кого */}
      <section className="py-32 px-6 border-t border-[#1a1a1a]">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Кому подойдет</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {AUDIENCE.map((item, idx) => (
              <div key={item.title} className="text-center scroll-reveal" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 border-t border-[#1a1a1a]">
        <div className="container mx-auto max-w-md">
          <div className="text-center mb-8 scroll-reveal">
            <h2 className="text-3xl font-bold text-white mb-2">Записаться</h2>
            <p className="text-gray-500">Сообщим о старте курсов</p>
          </div>
          <div className="card p-8 scroll-reveal delay-1">
            <EmailForm source="lab" title="" description="" buttonText="Записаться" />
          </div>
        </div>
      </section>
    </div>
  )
}
