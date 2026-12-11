'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function AutomationPage() {
  const [activeStep, setActiveStep] = useState(0)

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

  const steps = [
    { icon: '📧', title: 'Подключить ИИ к почте', desc: 'API Gmail/Outlook', time: '1 день' },
    { icon: '📋', title: 'Создать шаблоны отчётов', desc: 'Типовые документы', time: '2 дня' },
    { icon: '🎯', title: 'Настроить приоритеты', desc: 'Правила сортировки', time: '1 день' },
    { icon: '🚀', title: 'Запустить пилот', desc: 'Тест на 2 недели', time: '2 недели' },
  ]

  const tools = [
    { name: 'ChatGPT', icon: '🤖' },
    { name: 'Zapier', icon: '⚡' },
    { name: 'Notion AI', icon: '📝' },
    { name: 'Gmail API', icon: '📧' },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero — тёмный минималистичный */}
      <section className="bg-[#0a0a0a] py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <Link href="/ai-practice" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Назад к темам
          </Link>

          <div className="flex items-center gap-6 mb-8">
            <div className="w-16 h-16 bg-[#FF6B4A] rounded-2xl flex items-center justify-center text-3xl">
              🎯
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                Автоматизация рутины
              </h1>
              <p className="text-xl text-gray-400">
                Освобождаем 15 часов в неделю с помощью ИИ
              </p>
            </div>
          </div>

          {/* Цифры */}
          <div className="grid grid-cols-3 gap-4 mt-12">
            <div className="bg-[#141414] border border-[#222] rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold text-white">15 часов</div>
              <div className="text-gray-500 text-sm mt-1">Было на рутину</div>
            </div>
            <div className="bg-[#141414] border border-[#222] rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold text-white">2 часа</div>
              <div className="text-gray-500 text-sm mt-1">Стало с ИИ</div>
            </div>
            <div className="bg-[#FF6B4A] rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold text-white">87%</div>
              <div className="text-white/80 text-sm mt-1">Экономия времени</div>
            </div>
          </div>
        </div>
      </section>

      {/* Проблема / Решение / Результат — белые карточки */}
      <section className="py-16 px-6 bg-[#fafafa]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Проблема */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 scroll-reveal">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-2xl mb-4">
                💼
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Проблема</h3>
              <p className="text-gray-600">
                Сотрудники тратят <strong className="text-black">15 часов в неделю</strong> на рутину: 
                отчёты, письма, планирование.
              </p>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="text-sm text-gray-500">Потеря времени</div>
                <div className="text-2xl font-bold text-black">-15 часов/нед</div>
              </div>
            </div>

            {/* Решение */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 scroll-reveal delay-1">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-2xl mb-4">
                🤖
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Решение</h3>
              <p className="text-gray-600">
                ИИ-агенты берут на себя: генерацию отчётов, ответы на письма, 
                планирование встреч.
              </p>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="text-sm text-gray-500">Автоматизировано</div>
                <div className="text-2xl font-bold text-black">12 задач</div>
              </div>
            </div>

            {/* Результат */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 scroll-reveal delay-2">
              <div className="w-12 h-12 bg-[#FF6B4A]/10 rounded-xl flex items-center justify-center text-2xl mb-4">
                📊
              </div>
              <h3 className="text-xl font-bold text-black mb-3">Результат</h3>
              <p className="text-gray-600">
                <strong className="text-black">87% времени освобождено</strong>. 
                Фокус на развитии бизнеса.
              </p>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="text-sm text-gray-500">Экономия в год</div>
                <div className="text-2xl font-bold text-[#FF6B4A]">~700 часов</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Таймлайн — минималистичный */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center text-black mb-12">
            Как внедрить за 2 недели
          </h2>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gray-200"></div>

            <div className="space-y-8">
              {steps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-6 scroll-reveal" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 relative z-10 transition-all ${
                    activeStep >= idx ? 'bg-[#FF6B4A] text-white' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {step.icon}
                  </div>
                  <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold text-black">{step.title}</h3>
                      <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{step.time}</span>
                    </div>
                    <p className="text-gray-600">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Инструменты — минималистичные */}
      <section className="py-16 px-6 bg-[#fafafa]">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center text-black mb-8">
            Инструменты
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tools.map((tool, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 text-center hover:shadow-md transition-shadow border border-gray-100">
                <div className="text-4xl mb-3">{tool.icon}</div>
                <div className="font-bold text-black">{tool.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Пример промпта — тёмный блок */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-[#0a0a0a] rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">💬</span>
              <h2 className="text-2xl font-bold text-white">Пример промпта</h2>
            </div>
            <div className="bg-[#141414] rounded-xl p-6 font-mono text-sm text-gray-300 mb-4 border border-[#222]">
              "Создай еженедельный отчёт по продажам. Используй данные из таблицы. 
              Выдели ключевые метрики и аномалии. Формат — PDF на 2 страницы."
            </div>
            <button className="px-6 py-3 bg-[#FF6B4A] text-white rounded-xl font-medium hover:bg-[#e55a3a] transition-colors flex items-center gap-2">
              📋 Скопировать промпт
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-[#fafafa]">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-black mb-4">
            Хотите так же?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Расскажем как автоматизировать процессы в вашей компании
          </p>
          <Link href="/#contact" className="inline-flex items-center gap-2 btn-primary text-lg font-medium px-10 py-4">
            Обсудить проект
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  )
}
