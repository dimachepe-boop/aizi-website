'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import EmailForm from '@/components/EmailForm'
import Decor from '@/components/Decor'

const MODULES = [
  { id: 'cost', name: 'Cost Control', version: 'v1.5', description: 'Управление затратами', stat: '-30%', statLabel: 'к затратам', demoUrl: '/demos/cost.html' },
  { id: 'profit', name: 'Profit', version: 'v4.3', description: 'Анализ прибыльности', stat: '+25%', statLabel: 'к прибыли', demoUrl: '/demos/profit.html' },
  { id: 'rent', name: 'Rent Control', version: 'v2.0', description: 'Управление арендой', stat: '100%', statLabel: 'контроль', demoUrl: '/demos/rent.html' },
  { id: 'hr', name: 'HR Hunter', version: 'v7.3', description: 'Рекрутинг', stat: '-40%', statLabel: 'ко времени найма', demoUrl: '/demos/hr.html' },
  { id: 'vm', name: 'VM Demo', version: 'Demo', description: 'Мерчандайзинг', stat: '2x', statLabel: 'скорость', demoUrl: '/demos/vm.html' },
  { id: 'priority', name: 'Priority', version: 'v1.1', description: 'Задачи с AI', stat: '+50%', statLabel: 'продуктивность', demoUrl: '/demos/portal.html' },
]

export default function HubPage() {
  const [activeDemo, setActiveDemo] = useState<typeof MODULES[0] | null>(null)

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
      {/* Hero — тёмный с декором */}
      <section className="section-dark py-32 px-6 relative overflow-hidden">
        <Decor variant="blue" />
        <div className="container mx-auto max-w-6xl relative z-10 text-center">
          <p className="text-sm text-gray-500 mb-6 tracking-widest uppercase animate-fade-up">
            B2B-платформа
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 animate-fade-up delay-1">
            AIzi Hub
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto animate-fade-up delay-2">
            6 модулей для автоматизации бизнеса. Локальное развертывание, Excel-интеграция.
          </p>
        </div>
      </section>

      {/* Статистика — светлая секция для контраста */}
      <section className="section-light py-24 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center scroll-reveal">
              <div className="text-4xl md:text-5xl font-bold text-black mb-2">6</div>
              <div className="text-sm text-gray-500">модулей</div>
            </div>
            <div className="text-center scroll-reveal delay-1">
              <div className="text-4xl md:text-5xl font-bold text-black mb-2">35%</div>
              <div className="text-sm text-gray-500">рост эффективности</div>
            </div>
            <div className="text-center scroll-reveal delay-2">
              <div className="text-4xl md:text-5xl font-bold text-black mb-2">24/7</div>
              <div className="text-sm text-gray-500">поддержка</div>
            </div>
            <div className="text-center scroll-reveal delay-3">
              <div className="text-4xl md:text-5xl font-bold text-black mb-2">100%</div>
              <div className="text-sm text-gray-500">локально</div>
            </div>
          </div>
        </div>
      </section>

      {/* Модули — тёмная секция с декором */}
      <section className="section-dark py-32 px-6 relative overflow-hidden">
        <Decor variant="purple" position="top-right" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">Модули</h2>
            <p className="text-gray-500">Выберите для демо</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULES.map((mod, idx) => (
              <div
                key={mod.id}
                className="card-dark group p-8 scroll-reveal text-center"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-center justify-center gap-2 mb-6">
                  <span className="text-xs px-3 py-1 bg-white/10 text-gray-400 rounded-full">
                    {mod.version}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{mod.name}</h3>
                <p className="text-gray-500 text-sm mb-4">{mod.description}</p>

                <div className="flex items-center justify-center gap-2 mb-6">
                  <span className="text-2xl font-bold text-white">{mod.stat}</span>
                  <span className="text-xs text-gray-500">{mod.statLabel}</span>
                </div>

                <button
                  onClick={() => setActiveDemo(mod)}
                  className="w-full bg-white text-black text-sm font-medium py-3 rounded-full hover:bg-gray-200 transition-all"
                >
                  Открыть демо
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Процесс — светлая секция для контраста */}
      <section className="section-light py-32 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-black">Как мы работаем</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { num: '1', title: 'Аудит', desc: 'Анализ процессов' },
              { num: '2', title: 'Пилот', desc: 'Тестовый запуск' },
              { num: '3', title: 'Внедрение', desc: 'Полный запуск' },
              { num: '4', title: 'Поддержка', desc: '24/7 помощь' },
            ].map((step, idx) => (
              <div key={step.num} className="text-center scroll-reveal" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-black mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — тёмная */}
      <section className="section-dark py-32 px-6">
        <div className="container mx-auto max-w-md">
          <div className="text-center mb-8 scroll-reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Запросить демо</h2>
            <p className="text-gray-500">Покажем на ваших данных</p>
          </div>
          <div className="card-dark p-8 scroll-reveal delay-1">
            <EmailForm source="hub" title="" description="" buttonText="Отправить" />
          </div>
        </div>
      </section>

      {/* Модальное окно с демо */}
      {activeDemo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-sm" onClick={() => setActiveDemo(null)} />
          <div className="relative w-full max-w-6xl h-[90vh] bg-[#0a0a0a] rounded-2xl overflow-hidden border border-[#1a1a1a]">
            <div className="flex items-center justify-between p-4 border-b border-[#1a1a1a]">
              <div className="flex items-center gap-3">
                <div>
                  <h3 className="font-bold text-white">{activeDemo.name} — Демо</h3>
                  <span className="text-xs text-gray-500">Только просмотр • 3 минуты</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Link href="/#contact" className="bg-white text-black text-xs font-medium px-4 py-2 rounded-full hover:bg-gray-200 transition-colors">
                  Полный доступ
                </Link>
                <button onClick={() => setActiveDemo(null)} className="p-2 text-gray-400 hover:text-white">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="w-full h-full bg-[#0a0a0a]">
              <iframe src={activeDemo.demoUrl} className="w-full h-full border-0" title={`${activeDemo.name} Demo`} sandbox="allow-scripts allow-same-origin" />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
