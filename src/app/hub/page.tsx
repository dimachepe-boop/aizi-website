'use client'

import { useState } from 'react'
import EmailForm from '@/components/EmailForm'

interface Module {
  id: string
  name: string
  version: string
  description: string
  features: string[]
  icon: string
  color: string
}

const MODULES: Module[] = [
  {
    id: 'cost',
    name: 'Cost Control',
    version: 'v1.5',
    description: 'Управление затратами сети магазинов. Контроль расходов, анализ себестоимости, управление площадью.',
    features: ['Обзор сети', 'Excel импорт/экспорт', 'Резервные копии JSON', 'Управление площадью'],
    icon: '💰',
    color: 'from-emerald-500 to-teal-600'
  },
  {
    id: 'profit',
    name: 'Profit',
    version: 'v4.3',
    description: 'Анализ прибыльности. Отслеживание доходов, расчет маржинальности, воронка продаж.',
    features: ['Обзор сети', 'Excel выгрузка', 'AI-аналитика', 'Прогнозирование'],
    icon: '📈',
    color: 'from-blue-500 to-indigo-600'
  },
  {
    id: 'rent',
    name: 'Rent Control',
    version: 'v2.0',
    description: 'Управление арендой. Договоры, платежи, индексация, контроль сроков.',
    features: ['Договоры аренды', 'Индексация', 'Excel замена', 'Уведомления'],
    icon: '🏢',
    color: 'from-purple-500 to-pink-600'
  },
  {
    id: 'hr',
    name: 'HR Hunter',
    version: 'v7.3',
    description: 'Рекрутинг и управление персоналом. Вакансии, кандидаты, воронка найма.',
    features: ['Вакансии', 'Кандидаты', 'Excel модуль', 'Воронка найма'],
    icon: '👥',
    color: 'from-orange-500 to-red-600'
  },
  {
    id: 'vm',
    name: 'VM Demo',
    version: 'Demo',
    description: 'Визуальный мерчандайзинг. Планограммы, размещение товаров, анализ выкладки.',
    features: ['Планограммы', 'Выкладка', 'Демо-режим', 'Визуализация'],
    icon: '🎨',
    color: 'from-cyan-500 to-blue-600'
  },
  {
    id: 'priority',
    name: 'Priority',
    version: 'v1.1',
    description: 'Управление задачами и приоритетами. Интеграция с Apple Notes и Calendar.',
    features: ['Задачи', 'Apple Notes sync', 'Calendar bridge', 'AI-классификация'],
    icon: '⚡',
    color: 'from-yellow-500 to-orange-600'
  }
]

export default function HubPage() {
  const [activeModule, setActiveModule] = useState<Module | null>(null)

  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero */}
      <section className="px-4 py-12">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              AIzi Hub
            </h1>
            <p className="text-xl text-slate-300 mb-2">
              Готовая B2B-платформа для управления бизнесом
            </p>
            <p className="text-slate-400 max-w-2xl mx-auto">
              6 модулей для автоматизации ключевых процессов: от контроля затрат 
              до HR-рекрутинга. Работает локально, без облачных зависимостей.
            </p>
          </div>

          {/* Статус */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="px-4 py-2 bg-emerald-900/30 border border-emerald-700 rounded-lg text-sm flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              Рабочая версия v1.5
            </div>
            <div className="px-4 py-2 bg-blue-900/30 border border-blue-700 rounded-lg text-sm">
              🖥️ Локальное развертывание
            </div>
            <div className="px-4 py-2 bg-purple-900/30 border border-purple-700 rounded-lg text-sm">
              📊 Excel интеграция
            </div>
          </div>
        </div>
      </section>

      {/* Модули */}
      <section className="px-4 py-12 bg-slate-900/30">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">Модули платформы</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {MODULES.map((mod) => (
              <div 
                key={mod.id}
                className="group p-6 rounded-xl bg-slate-800/50 border border-slate-700 card-hover hover:border-blue-500/50 cursor-pointer"
                onClick={() => setActiveModule(mod)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${mod.color} flex items-center justify-center text-2xl`}>
                    {mod.icon}
                  </div>
                  <span className="text-xs px-2 py-1 bg-slate-700 rounded text-slate-300">
                    {mod.version}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{mod.name}</h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">{mod.description}</p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {mod.features.slice(0, 3).map((f) => (
                    <span key={f} className="text-xs px-2 py-1 bg-slate-700/50 rounded text-slate-300">
                      {f}
                    </span>
                  ))}
                </div>

                <span className="text-blue-400 text-sm font-medium group-hover:text-blue-300">
                  Подробнее →
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Детали модуля */}
      {activeModule && (
        <section className="px-4 py-12">
          <div className="container mx-auto max-w-4xl">
            <div className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${activeModule.color} flex items-center justify-center text-3xl`}>
                    {activeModule.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{activeModule.name}</h3>
                    <span className="text-slate-400 text-sm">{activeModule.version}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveModule(null)}
                  className="text-slate-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>

              <p className="text-slate-300 mb-6">{activeModule.description}</p>

              <h4 className="font-semibold text-white mb-3">Возможности:</h4>
              <ul className="grid md:grid-cols-2 gap-2 mb-6">
                {activeModule.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-slate-300 text-sm">
                    <span className="text-green-400">✓</span> {f}
                  </li>
                ))}
              </ul>

              <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700 mb-6">
                <p className="text-slate-400 text-sm mb-2">📦 Технологии:</p>
                <div className="flex flex-wrap gap-2">
                  {['Python 3.10+', 'SQLite', 'HTML5', 'CSS3', 'JavaScript', 'Excel .xlsx'].map((tech) => (
                    <span key={tech} className="text-xs px-2 py-1 bg-slate-700 rounded text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                Запросить демо-доступ
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Техническая информация */}
      <section className="px-4 py-12 bg-slate-900/30">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">Технические особенности</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 text-center border border-slate-800 rounded-xl">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="font-semibold mb-2">Безопасность</h3>
              <p className="text-sm text-slate-400">PBKDF2-HMAC-SHA256, 310 000 итераций, HttpOnly-сессии, CSRF-токены</p>
            </div>

            <div className="p-6 text-center border border-slate-800 rounded-xl">
              <div className="text-4xl mb-4">🏢</div>
              <h3 className="font-semibold mb-2">Мультитенантность</h3>
              <p className="text-sm text-slate-400">Разделение компаний, изоляция данных, лицензии со сроком действия</p>
            </div>

            <div className="p-6 text-center border border-slate-800 rounded-xl">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="font-semibold mb-2">Excel-интеграция</h3>
              <p className="text-sm text-slate-400">Импорт/экспорт .xlsx, резервные копии JSON, проверка колонок</p>
            </div>

            <div className="p-6 text-center border border-slate-800 rounded-xl">
              <div className="text-4xl mb-4">🖥️</div>
              <h3 className="font-semibold mb-2">Локальный запуск</h3>
              <p className="text-sm text-slate-400">Без Docker и облака, SQLite, автовыбор порта, macOS/Windows</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-12">
        <div className="container mx-auto max-w-md">
          <div className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700">
            <EmailForm 
              source="hub"
              title="Запросить демо AIzi Hub"
              description="Оставьте заявку — покажем платформу в действии, обсудим задачи вашего бизнеса"
              buttonText="Запросить демо"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
