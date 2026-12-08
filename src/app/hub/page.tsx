'use client'

import { useState } from 'react'
import Link from 'next/link'
import EmailForm from '@/components/EmailForm'

const MODULES = [
  {
    id: 'cost',
    name: 'Cost Control',
    version: 'v1.5',
    description: 'Управление затратами сети магазинов',
    icon: '💰',
    color: 'from-emerald-500 to-teal-600',
    demoUrl: '/demos/cost.html',
    stat: '-30%',
    statLabel: 'к затратам'
  },
  {
    id: 'profit',
    name: 'Profit',
    version: 'v4.3',
    description: 'Анализ прибыльности и маржинальности',
    icon: '📈',
    color: 'from-blue-500 to-indigo-600',
    demoUrl: '/demos/profit.html',
    stat: '+25%',
    statLabel: 'к прибыли'
  },
  {
    id: 'rent',
    name: 'Rent Control',
    version: 'v2.0',
    description: 'Управление арендой и договорами',
    icon: '🏢',
    color: 'from-purple-500 to-pink-600',
    demoUrl: '/demos/rent.html',
    stat: '100%',
    statLabel: 'контроль платежей'
  },
  {
    id: 'hr',
    name: 'HR Hunter',
    version: 'v7.3',
    description: 'Рекрутинг и управление персоналом',
    icon: '👥',
    color: 'from-orange-500 to-red-600',
    demoUrl: '/demos/hr.html',
    stat: '-40%',
    statLabel: 'ко времени найма'
  },
  {
    id: 'vm',
    name: 'VM Demo',
    version: 'Demo',
    description: 'Визуальный мерчандайзинг',
    icon: '🎨',
    color: 'from-cyan-500 to-blue-600',
    demoUrl: '/demos/vm.html',
    stat: '2x',
    statLabel: 'скорость планограмм'
  },
  {
    id: 'priority',
    name: 'Priority',
    version: 'v1.1',
    description: 'Задачи и приоритеты с AI',
    icon: '⚡',
    color: 'from-yellow-500 to-orange-600',
    demoUrl: '/demos/portal.html',
    stat: '+50%',
    statLabel: 'к продуктивности'
  }
]

export default function HubPage() {
  const [activeDemo, setActiveDemo] = useState<typeof MODULES[0] | null>(null)

  return (
    <div className="min-h-screen pt-24 pb-8">
      {/* Hero — компактный */}
      <section className="px-6 py-8">
        <div className="container mx-auto text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2 text-center">
            Aizi Hub
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Готовые B2B-модули для автоматизации бизнеса. Локальное развертывание, Excel-интеграция.
          </p>
        </div>
      </section>

      {/* Статистика — акценты */}
      <section className="px-6 py-4">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-blue-600 dark:text-blue-400">6</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">модулей</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-green-600 dark:text-green-400">35%</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">рост эффективности</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-purple-600 dark:text-purple-400">24/7</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">поддержка</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-orange-600 dark:text-orange-400">100%</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">локально</div>
            </div>
          </div>
        </div>
      </section>

      {/* Модули с демо */}
      <section className="px-6 py-6">
        <div className="container mx-auto">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 text-center">
            Модули платформы
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {MODULES.map((mod) => (
              <div
                key={mod.id}
                className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${mod.color} flex items-center justify-center text-lg`}>
                    {mod.icon}
                  </div>
                  <span className="text-xs px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded">
                    {mod.version}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 dark:text-white mb-1">
                  {mod.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
                  {mod.description}
                </p>

                {/* Акцент — статистика */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                    {mod.stat}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {mod.statLabel}
                  </span>
                </div>

                <button
                  onClick={() => setActiveDemo(mod)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  Открыть демо
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Модальное окно с демо */}
      {activeDemo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            onClick={() => setActiveDemo(null)}
          />

          <div className="relative w-full max-w-6xl h-[90vh] bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xl">{activeDemo.icon}</span>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                    {activeDemo.name} — Демо
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Только просмотр • 3 минуты
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/#contact"
                  className="hidden sm:inline-flex items-center gap-2 bg-blue-600 text-white text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Полный доступ
                </Link>
                <button
                  onClick={() => setActiveDemo(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="w-full h-full bg-slate-100 dark:bg-slate-900">
              <iframe
                src={activeDemo.demoUrl}
                className="w-full h-full border-0"
                title={`${activeDemo.name} Demo`}
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          </div>
        </div>
      )}

      {/* Процесс — компактный */}
      <section className="px-6 py-6 bg-slate-50 dark:bg-slate-800/50">
        <div className="container mx-auto">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 text-center">
            Как мы работаем
          </h2>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold text-blue-600 dark:text-blue-400">1</div>
              <div className="text-xs font-medium text-slate-900 dark:text-white">Аудит</div>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold text-blue-600 dark:text-blue-400">2</div>
              <div className="text-xs font-medium text-slate-900 dark:text-white">Пилот</div>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold text-blue-600 dark:text-blue-400">3</div>
              <div className="text-xs font-medium text-slate-900 dark:text-white">Внедрение</div>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold text-blue-600 dark:text-blue-400">4</div>
              <div className="text-xs font-medium text-slate-900 dark:text-white">Поддержка</div>
            </div>
          </div>
        </div>
      </section>

      {/* Технологии — компактно */}
      <section className="px-6 py-6">
        <div className="container mx-auto">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 text-center">
            Технологии
          </h2>

          <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
            {['Python', 'SQLite', 'Excel', 'AI/ML', 'Local Deploy', 'API'].map((tech) => (
              <span key={tech} className="text-xs px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-6">
        <div className="container mx-auto max-w-md">
          <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            <EmailForm 
              source="hub"
              title="Запросить демо"
              description="Покажем платформу на ваших данных"
              buttonText="Отправить"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
