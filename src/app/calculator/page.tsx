'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ROICalculator() {
  const [employees, setEmployees] = useState(10)
  const [hoursPerWeek, setHoursPerWeek] = useState(5)
  const [salary, setSalary] = useState(80000)
  const [automationPercent, setAutomationPercent] = useState(30)

  // Расчеты
  const hourlyRate = salary / 160 // примерно 160 рабочих часов в месяц
  const monthlyHoursSaved = (employees * hoursPerWeek * 4.3 * automationPercent) / 100
  const monthlySavings = monthlyHoursSaved * hourlyRate
  const yearlySavings = monthlySavings * 12
  const implementationCost = 150000 // средняя стоимость внедрения
  const paybackMonths = implementationCost / monthlySavings

  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero */}
      <section className="px-6 py-12">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 text-center">
            Калькулятор ROI от ИИ
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Рассчитайте, сколько ваш бизнес может сэкономить с помощью автоматизации процессов
          </p>
        </div>
      </section>

      {/* Калькулятор */}
      <section className="px-6 py-12">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Ввод данных */}
              <div className="space-y-8">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">
                  Параметры вашего бизнеса
                </h2>

                {/* Количество сотрудников */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Количество сотрудников
                  </label>
                  <input
                    type="number"
                    value={employees}
                    onChange={(e) => setEmployees(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                    min="1"
                  />
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Сколько человек в вашей компании?
                  </p>
                </div>

                {/* Часы на рутину */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Часы на рутинные задачи в неделю
                  </label>
                  <input
                    type="number"
                    value={hoursPerWeek}
                    onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                    min="0"
                    max="40"
                  />
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Сколько часов в неделю тратится на повторяющиеся задачи?
                  </p>
                </div>

                {/* Зарплата */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Средняя зарплата (руб/мес)
                  </label>
                  <input
                    type="number"
                    value={salary}
                    onChange={(e) => setSalary(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                    min="10000"
                    step="5000"
                  />
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Среднемесячная зарплата одного сотрудника
                  </p>
                </div>

                {/* Процент автоматизации */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Процент автоматизации: {automationPercent}%
                  </label>
                  <input
                    type="range"
                    value={automationPercent}
                    onChange={(e) => setAutomationPercent(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    min="10"
                    max="70"
                    step="5"
                  />
                  <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-1">
                    <span>10%</span>
                    <span>70%</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Какую часть задач можно автоматизировать? Обычно 30-50%
                  </p>
                </div>
              </div>

              {/* Результаты */}
              <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-8">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">
                  Ваш результат
                </h2>

                <div className="space-y-6">
                  {/* Экономия в месяц */}
                  <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                    <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                      Экономия в месяц
                    </div>
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                      {Math.round(monthlySavings).toLocaleString('ru-RU')} ₽
                    </div>
                  </div>

                  {/* Экономия в год */}
                  <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                    <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                      Экономия в год
                    </div>
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                      {Math.round(yearlySavings).toLocaleString('ru-RU')} ₽
                    </div>
                  </div>

                  {/* Окупаемость */}
                  <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                    <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                      Окупаемость внедрения
                    </div>
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                      {paybackMonths.toFixed(1)} мес
                    </div>
                  </div>

                  {/* Часы экономии */}
                  <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                    <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                      Освобождено часов в месяц
                    </div>
                    <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                      {Math.round(monthlyHoursSaved)} ч
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    <strong>Примечание:</strong> Расчет приблизительный. Точная оценка требует аудита ваших процессов.
                  </p>
                </div>

                <Link
                  href="/#contact"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-lg transition-colors"
                >
                  Получить точный расчет
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Как это работает */}
      <section className="px-6 py-12 bg-slate-50 dark:bg-slate-800/50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12 text-center">
            Как мы считаем
          </h2>

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mx-auto mb-4 text-xl font-bold text-blue-600 dark:text-blue-400">
                1
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">Аудит</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Анализируем процессы и определяем, что можно автоматизировать
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mx-auto mb-4 text-xl font-bold text-blue-600 dark:text-blue-400">
                2
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">Расчет</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Определяем экономию времени и денег для вашего случая
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mx-auto mb-4 text-xl font-bold text-blue-600 dark:text-blue-400">
                3
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">Пилот</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Запускаем тестовое решение на одном процессе
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mx-auto mb-4 text-xl font-bold text-blue-600 dark:text-blue-400">
                4
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">Масштаб</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Внедряем во всю компанию и считаем реальный ROI
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
