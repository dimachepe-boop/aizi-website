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
    { name: 'ChatGPT', icon: '🤖', color: 'bg-green-100' },
    { name: 'Zapier', icon: '⚡', color: 'bg-orange-100' },
    { name: 'Notion AI', icon: '📝', color: 'bg-gray-100' },
    { name: 'Gmail API', icon: '📧', color: 'bg-red-100' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero с градиентом */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 opacity-90"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <Link href="/ai-practice" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Назад к темам
          </Link>

          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center text-5xl">
              🎯
            </div>
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-2">
                Автоматизация рутины
              </h1>
              <p className="text-xl text-white/80">
                Освобождаем 15 часов в неделю с помощью ИИ
              </p>
            </div>
          </div>

          {/* Быстрые цифры */}
          <div className="grid grid-cols-3 gap-4 mt-12">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold text-white">15 часов</div>
              <div className="text-white/70 text-sm mt-1">Было на рутину</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold text-white">2 часа</div>
              <div className="text-white/70 text-sm mt-1">Стало с ИИ</div>
            </div>
            <div className="bg-[#FF6B4A] rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold text-white">87%</div>
              <div className="text-white/80 text-sm mt-1">Экономия времени</div>
            </div>
          </div>
        </div>
      </section>

      {/* Проблема / Решение / Результат */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Проблема */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border-t-4 border-red-400 scroll-reveal">
              <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center text-3xl mb-4">
                💼
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Проблема</h3>
              <p className="text-gray-600">
                Сотрудники тратят <strong className="text-red-600">15 часов в неделю</strong> на рутину: 
                отчёты, письма, планирование. Нет времени на стратегические задачи.
              </p>
              <div className="mt-4 p-3 bg-red-50 rounded-xl">
                <div className="text-sm text-red-600 font-medium">Боль компании</div>
                <div className="text-2xl font-bold text-red-700">-15 часов/нед</div>
              </div>
            </div>

            {/* Решение */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border-t-4 border-blue-400 scroll-reveal delay-1">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl mb-4">
                🤖
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Решение</h3>
              <p className="text-gray-600">
                ИИ-агенты берут на себя: генерацию отчётов, ответы на письма, 
                планирование встреч, обработку документов.
              </p>
              <div className="mt-4 p-3 bg-blue-50 rounded-xl">
                <div className="text-sm text-blue-600 font-medium">Автоматизировано</div>
                <div className="text-2xl font-bold text-blue-700">12 задач</div>
              </div>
            </div>

            {/* Результат */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border-t-4 border-green-400 scroll-reveal delay-2">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-3xl mb-4">
                📊
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Результат</h3>
              <p className="text-gray-600">
                <strong className="text-green-600">87% времени освобождено</strong>. 
                Сотрудники фокусируются на развитии бизнеса вместо бумажной работы.
              </p>
              <div className="mt-4 p-3 bg-green-50 rounded-xl">
                <div className="text-sm text-green-600 font-medium">Экономия в год</div>
                <div className="text-2xl font-bold text-green-700">~700 часов</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Таймлайн внедрения */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Как внедрить за 2 недели
          </h2>

          <div className="relative">
            {/* Линия таймлайна */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 to-purple-500"></div>

            <div className="space-y-8">
              {steps.map((step, idx) => (
                <div 
                  key={idx} 
                  className={`flex items-start gap-6 scroll-reveal ${idx % 2 === 0 ? '' : 'md:flex-row-reverse'}`}
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 relative z-10 transition-all ${
                    activeStep >= idx ? 'bg-[#FF6B4A] scale-110' : 'bg-white border-2 border-gray-200'
                  }`}>
                    {step.icon}
                  </div>
                  <div className="flex-1 bg-white rounded-2xl p-6 shadow-md">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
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

      {/* Инструменты */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Инструменты
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tools.map((tool, idx) => (
              <div key={idx} className={`${tool.color} rounded-2xl p-6 text-center hover:scale-105 transition-transform cursor-pointer`}>
                <div className="text-4xl mb-2">{tool.icon}</div>
                <div className="font-bold text-gray-900">{tool.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Пример промпта */}
      <section className="py-16 px-6 bg-gray-900">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-gray-800 rounded-3xl p-8 border border-gray-700">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">💬</span>
              <h2 className="text-2xl font-bold text-white">Пример промпта</h2>
            </div>
            <div className="bg-gray-900 rounded-xl p-6 font-mono text-sm text-green-400 mb-4">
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
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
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
