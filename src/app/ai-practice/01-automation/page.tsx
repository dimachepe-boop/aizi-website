'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'

export default function AutomationPage() {
  const [activeStep, setActiveStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    // Анимация появления
    setIsVisible(true)

    // Прогресс-бар
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 87) {
          clearInterval(timer)
          return 87
        }
        return prev + 1
      })
    }, 30)

    // Intersection Observer для scroll-анимаций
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

    return () => {
      clearInterval(timer)
      observer.disconnect()
    }
  }, [])

  const steps = [
    { icon: '📧', title: 'Подключить ИИ к почте', desc: 'API Gmail/Outlook', time: '1 день', num: '01' },
    { icon: '📋', title: 'Создать шаблоны', desc: 'Типовые документы', time: '2 дня', num: '02' },
    { icon: '🎯', title: 'Настроить правила', desc: 'Приоритизация писем', time: '1 день', num: '03' },
    { icon: '🚀', title: 'Запустить пилот', desc: 'Тест на 2 недели', time: '2 недели', num: '04' },
  ]

  const tools = [
    { name: 'ChatGPT', icon: '🤖', desc: 'Генерация текстов' },
    { name: 'Zapier', icon: '⚡', desc: 'Автоматизация процессов' },
    { name: 'Notion AI', icon: '📝', desc: 'Умные заметки' },
    { name: 'Gmail API', icon: '📧', desc: 'Обработка писем' },
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero с параллаксом и геометрией */}
      <section ref={heroRef} className="relative min-h-screen flex items-center py-24 px-6">
        {/* Геометрические фигуры */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 border border-white/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 border border-orange-500/20 rounded-full animate-pulse delay-700"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full"></div>
          <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-orange-500 rounded-full animate-ping"></div>
          <div className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-white rounded-full animate-ping delay-300"></div>
        </div>

        <div className="container mx-auto max-w-7xl relative z-10">
          {/* Назад */}
          <Link href="/ai-practice" className="inline-flex items-center gap-2 text-gray-500 hover:text-white mb-12 transition-colors group">
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="uppercase tracking-widest text-sm">Назад к темам</span>
          </Link>

          {/* Заголовок с большим номером */}
          <div className="flex items-end gap-8 mb-16">
            <div className="text-[12rem] font-bold text-white/5 leading-none select-none">01</div>
            <div className="pb-4">
              <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center text-4xl mb-6 rotate-3 hover:rotate-0 transition-transform">
                🎯
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">
                Автоматизация<br />
                <span className="text-orange-500">рутины</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-xl">
                Освобождаем 15 часов в неделю с помощью ИИ-агентов
              </p>
            </div>
          </div>

          {/* Большие цифры с анимацией */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-white/10 to-transparent rounded-3xl blur opacity-25 group-hover:opacity-50 transition-opacity"></div>
              <div className="relative bg-gray-900 border border-white/10 rounded-3xl p-8 hover:border-white/30 transition-colors">
                <div className="text-6xl font-bold text-white mb-2">15ч</div>
                <div className="text-gray-500 uppercase tracking-widest text-sm">Было на рутину</div>
                <div className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-white/30 rounded-full" style={{width: '100%'}}></div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#FF6B4A]/20 to-transparent rounded-3xl blur opacity-25 group-hover:opacity-50 transition-opacity"></div>
              <div className="relative bg-gray-900 border border-orange-500/30 rounded-3xl p-8 hover:border-orange-500 transition-colors">
                <div className="text-6xl font-bold text-orange-500 mb-2">2ч</div>
                <div className="text-gray-500 uppercase tracking-widest text-sm">Стало с ИИ</div>
                <div className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500 rounded-full" style={{width: '13%'}}></div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#FF6B4A] to-[#FF6B4A]/50 rounded-3xl blur opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <div className="relative bg-orange-500 rounded-3xl p-8">
                <div className="text-6xl font-bold text-white mb-2">{progress}%</div>
                <div className="text-white/80 uppercase tracking-widest text-sm">Экономия времени</div>
                <div className="mt-4 flex items-center gap-2">
                  <div className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full transition-all duration-100" style={{width: `${progress}%`}}></div>
                  </div>
                  <span className="text-white font-bold">{progress}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Проблема/Решение — сплит-экран */}
      <section className="relative py-24 px-6 bg-gray-950">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Левая часть — проблема */}
            <div className="scroll-reveal">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full mb-6">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                <span className="text-sm text-gray-400 uppercase tracking-widest">Проблема</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Сотрудники тонут<br />в <span className="text-gray-500">рутине</span>
              </h2>
              <p className="text-xl text-gray-400 mb-8">
                15 часов в неделю на отчёты, письма, планирование. 
                Нет времени на стратегию и развитие.
              </p>

              {/* Визуализация проблемы */}
              <div className="space-y-4">
                {[
                  { task: 'Отчёты', time: '4 часа', width: '80%', color: 'bg-red-500/50' },
                  { task: 'Письма', time: '6 часов', width: '100%', color: 'bg-red-500/70' },
                  { task: 'Планирование', time: '3 часа', width: '60%', color: 'bg-red-500/40' },
                  { task: 'Документы', time: '2 часа', width: '40%', color: 'bg-red-500/30' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <span className="text-gray-400 w-32">{item.task}</span>
                    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className={`h-full ${item.color} rounded-full`} style={{width: item.width}}></div>
                    </div>
                    <span className="text-red-400 font-mono w-16 text-right">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Правая часть — решение */}
            <div className="scroll-reveal delay-200">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 rounded-full mb-6">
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
                <span className="text-sm text-orange-500 uppercase tracking-widest">Решение</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                ИИ берёт рутину<br />на <span className="text-orange-500">себя</span>
              </h2>
              <p className="text-xl text-gray-400 mb-8">
                Агенты работают 24/7. Отчёты, письма, планирование — автоматически.
              </p>

              {/* Визуализация решения */}
              <div className="bg-gray-900 border border-white/10 rounded-3xl p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-2xl">
                    🤖
                  </div>
                  <div>
                    <div className="font-bold">AI-агент активен</div>
                    <div className="text-sm text-gray-500">Работает 24/7</div>
                  </div>
                  <div className="ml-auto flex gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse delay-100"></span>
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse delay-200"></span>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { task: 'Отчёт создан', time: '2 мин', done: true },
                    { task: '150 писем обработано', time: '5 мин', done: true },
                    { task: 'Встречи запланированы', time: '1 мин', done: true },
                    { task: 'Документы отсортированы', time: '3 мин', done: false },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${item.done ? 'bg-green-500/20 text-green-500' : 'bg-orange-500/20 text-orange-500'}`}>
                        {item.done ? '✓' : '⟳'}
                      </div>
                      <span className="flex-1 text-gray-300">{item.task}</span>
                      <span className="text-gray-500 font-mono text-sm">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Таймлайн — горизонтальный */}
      <section className="py-24 px-6 bg-black overflow-hidden">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
            Внедрение за <span className="text-orange-500">2 недели</span>
          </h2>

          <div className="relative">
            {/* Линия */}
            <div className="absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

            <div className="grid md:grid-cols-4 gap-8">
              {steps.map((step, idx) => (
                <div 
                  key={idx} 
                  className="relative scroll-reveal group cursor-pointer"
                  style={{ animationDelay: `${idx * 0.15}s` }}
                  onMouseEnter={() => setActiveStep(idx)}
                >
                  {/* Точка на линии */}
                  <div className={`absolute top-8 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full transition-all ${
                    activeStep === idx ? 'bg-orange-500 scale-150 shadow-orange-500/50' : 'bg-white/20'
                  }`}></div>

                  <div className={`pt-20 text-center transition-all ${activeStep === idx ? 'transform -translate-y-2' : ''}`}>
                    <div className="text-6xl mb-4 opacity-50 font-bold">{step.num}</div>
                    <div className="text-4xl mb-4">{step.icon}</div>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-gray-500 text-sm mb-2">{step.desc}</p>
                    <span className="inline-block px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400">
                      {step.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Инструменты — карточки с hover-эффектом */}
      <section className="py-24 px-6 bg-gray-950">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Инструменты
          </h2>

          <div className="grid md:grid-cols-4 gap-4">
            {tools.map((tool, idx) => (
              <div 
                key={idx} 
                className="group relative bg-gray-900 border border-white/10 rounded-2xl p-6 hover:border-orange-500/50 transition-all hover:-translate-y-1 scroll-reveal"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{tool.icon}</div>
                <h3 className="font-bold text-lg mb-1">{tool.name}</h3>
                <p className="text-gray-500 text-sm">{tool.desc}</p>
                <div className="absolute top-4 right-4 w-2 h-2 bg-white/20 rounded-full group-hover:bg-orange-500 transition-colors"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Промпт — терминал */}
      <section className="py-24 px-6 bg-black">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-gray-900 border border-white/10 rounded-3xl overflow-hidden">
            {/* Заголовок окна */}
            <div className="flex items-center gap-2 px-6 py-4 border-b border-white/10">
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <span className="ml-4 text-gray-500 text-sm font-mono">prompt.txt</span>
            </div>

            <div className="p-8">
              <div className="font-mono text-lg text-gray-300 mb-6">
                <span className="text-orange-500">$</span> Создай еженедельный отчёт по продажам...
              </div>
              <div className="bg-black rounded-xl p-6 font-mono text-sm text-gray-400 border border-white/5">
                "Создай еженедельный отчёт по продажам. Используй данные из таблицы. 
                Выдели ключевые метрики и аномалии. Формат — PDF на 2 страницы."
              </div>
              <button className="mt-6 px-6 py-3 bg-orange-500 text-white rounded-xl font-medium hover:bg-orange-600 transition-all flex items-center gap-2 group">
                <span className="group-hover:scale-110 transition-transform">📋</span>
                Скопировать промпт
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA — большой */}
      <section className="py-32 px-6 bg-gray-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.03"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>

        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Готовы освободить<br />
            <span className="text-orange-500">15 часов</span> в неделю?
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Расскажем как автоматизировать процессы в вашей компании за 2 недели
          </p>
          <Link 
            href="/#contact" 
            className="inline-flex items-center gap-3 bg-orange-500 text-white text-lg font-bold px-12 py-6 rounded-full hover:bg-orange-600 hover:scale-105 transition-all shadow-orange-500/30"
          >
            Обсудить проект
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  )
}
