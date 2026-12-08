'use client'

import { useState } from 'react'
import Link from 'next/link'
import DemoWrapper from '@/components/DemoWrapper'

const DEMOS = [
  {
    id: 'cost',
    name: 'Cost Control',
    version: 'v1.5',
    description: 'Управление затратами сети магазинов. Контроль расходов, анализ себестоимости, управление площадью.',
    features: ['Обзор сети', 'Excel импорт/экспорт', 'Резервные копии JSON', 'Управление площадью'],
    icon: '💰',
    color: 'from-emerald-500 to-teal-600',
    demoUrl: '/demos/cost.html',
    status: 'available'
  },
  {
    id: 'profit',
    name: 'Profit',
    version: 'v4.3',
    description: 'Анализ прибыльности. Отслеживание доходов, расчет маржинальности, воронка продаж.',
    features: ['Обзор сети', 'Excel выгрузка', 'AI-аналитика', 'Прогнозирование'],
    icon: '📈',
    color: 'from-blue-500 to-indigo-600',
    demoUrl: '/demos/profit.html',
    status: 'available'
  },
  {
    id: 'rent',
    name: 'Rent Control',
    version: 'v2.0',
    description: 'Управление арендой. Договоры, платежи, индексация, контроль сроков.',
    features: ['Договоры аренды', 'Индексация', 'Excel замена', 'Уведомления'],
    icon: '🏢',
    color: 'from-purple-500 to-pink-600',
    demoUrl: '/demos/rent.html',
    status: 'available'
  },
  {
    id: 'hr',
    name: 'HR Hunter',
    version: 'v7.3',
    description: 'Рекрутинг и управление персоналом. Вакансии, кандидаты, воронка найма.',
    features: ['Вакансии', 'Кандидаты', 'Excel модуль', 'Воронка найма'],
    icon: '👥',
    color: 'from-orange-500 to-red-600',
    demoUrl: '/demos/hr.html',
    status: 'available'
  },
  {
    id: 'vm',
    name: 'VM Demo',
    version: 'Demo',
    description: 'Визуальный мерчандайзинг. Планограммы, размещение товаров, анализ выкладки.',
    features: ['Планограммы', 'Выкладка', 'Демо-режим', 'Визуализация'],
    icon: '🎨',
    color: 'from-cyan-500 to-blue-600',
    demoUrl: '/demos/vm.html',
    status: 'available'
  },
  {
    id: 'priority',
    name: 'Priority',
    version: 'v1.1',
    description: 'Управление задачами и приоритетами. Интеграция с Apple Notes и Calendar.',
    features: ['Задачи', 'Apple Notes sync', 'Calendar bridge', 'AI-классификация'],
    icon: '⚡',
    color: 'from-yellow-500 to-orange-600',
    demoUrl: '/demos/portal.html',
    status: 'available'
  }
]

export default function DemosPage() {
  const [activeDemo, setActiveDemo] = useState<typeof DEMOS[0] | null>(null)

  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero */}
      <section className="px-6 py-12">
        <div className="container mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Демо-версии модулей
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl">
            Попробуйте интерфейс Aizi Hub прямо в браузере. Демо-режим с ограниченным доступом — только просмотр.
          </p>
        </div>
      </section>

      {/* Информация о демо-режиме */}
      <section className="px-6 py-4">
        <div className="container mx-auto">
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4 max-w-4xl">
            <div className="flex items-start gap-3">
              <span className="text-2xl">ℹ️</span>
              <div>
                <h3 className="font-bold text-blue-900 dark:text-blue-300 mb-1">О демо-режиме</h3>
                <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
                  <li>• Только просмотр — редактирование недоступно</li>
                  <li>• Ограниченное время: 3 минуты на демо</li>
                  <li>• По истечении времени — переход к форме запроса полного доступа</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Демо-модули */}
      <section className="px-6 py-12">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEMOS.map((demo) => (
              <div
                key={demo.id}
                className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-xl transition-all"
              >
                {/* Превью */}
                <div className={`h-40 bg-gradient-to-br ${demo.color} flex items-center justify-center relative`}>
                  <span className="text-5xl text-white/90">{demo.icon}</span>
                  <div className="absolute top-4 right-4">
                    <span className="text-xs px-2 py-1 bg-white/20 text-white rounded-full backdrop-blur-sm">
                      {demo.version}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="text-xs px-2 py-1 bg-black/30 text-white rounded-full backdrop-blur-sm">
                      🔒 Демо-режим
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {demo.name}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2">
                    {demo.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {demo.features.slice(0, 3).map((f) => (
                      <span key={f} className="text-xs px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded">
                        {f}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setActiveDemo(demo)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors"
                  >
                    Открыть демо
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Модальное окно с защищённым демо */}
      {activeDemo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            onClick={() => setActiveDemo(null)}
          />

          <div className="relative w-full max-w-7xl h-[95vh] bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl">
            {/* Заголовок */}
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{activeDemo.icon}</span>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    {activeDemo.name} — Демо
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {activeDemo.version} • Только просмотр • 3 минуты
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/#contact"
                  className="hidden sm:inline-flex items-center gap-2 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Запросить полный доступ
                </Link>
                <button
                  onClick={() => setActiveDemo(null)}
                  className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Защищённое демо */}
            <div className="w-full h-full bg-slate-100 dark:bg-slate-900">
              <DemoWrapper title={activeDemo.name} demoUrl={activeDemo.demoUrl}>
                <iframe
                  src={activeDemo.demoUrl}
                  className="w-full h-full border-0"
                  title={`${activeDemo.name} Demo`}
                  sandbox="allow-scripts allow-same-origin"
                  style={{ pointerEvents: 'auto' }}
                />
              </DemoWrapper>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="px-6 py-12 bg-slate-50 dark:bg-slate-800/50">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Нужна полная версия?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-xl mx-auto">
            Оставьте заявку — покажем все возможности на ваших данных, обсудим условия внедрения
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg transition-colors"
          >
            Связаться с нами
          </Link>
        </div>
      </section>
    </div>
  )
}
