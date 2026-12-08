import Link from 'next/link'

const PLANS = [
  {
    id: 'starter',
    name: 'Старт',
    description: 'Для малого бизнеса (до 20 сотрудников)',
    features: [
      '1 модуль на выбор',
      'До 5 пользователей',
      'Базовая настройка',
      'Excel импорт/экспорт',
      'Email поддержка'
    ],
    cta: 'Обсудить'
  },
  {
    id: 'business',
    name: 'Бизнес',
    description: 'Для среднего бизнеса (20-100 сотрудников)',
    features: [
      'Все 6 модулей',
      'До 50 пользователей',
      'Кастомная настройка',
      'Интеграция с 1С/CRM',
      'Выделенный менеджер',
      'Обучение команды'
    ],
    cta: 'Обсудить'
  },
  {
    id: 'enterprise',
    name: 'Корпорация',
    description: 'Для крупных компаний (100+ сотрудников)',
    features: [
      'Неограниченно модулей',
      'Неограниченно пользователей',
      'On-premise развертывание',
      'Кастомная разработка',
      'SLA 99.9%',
      'Выделенная команда'
    ],
    cta: 'Связаться'
  }
]

export default function PricingPage() {
  return (
    <div className="min-h-screen pt-24 pb-8">
      {/* Hero */}
      <section className="px-6 py-8">
        <div className="container mx-auto text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3 text-center">
            Тарифы
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Три варианта для разного масштаба. Стоимость рассчитываем индивидуально.
          </p>
        </div>
      </section>

      {/* Тарифы */}
      <section className="px-6 py-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4"
              >
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1 text-center">
                  {plan.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 text-center">
                  {plan.description}
                </p>

                <ul className="space-y-2 mb-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-xs">
                      <svg className="w-3.5 h-3.5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-slate-600 dark:text-slate-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/#contact"
                  className="block w-full text-center text-xs font-medium py-2 px-4 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-6">
        <div className="container mx-auto text-center">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-colors"
          >
            Получить консультацию
          </Link>
        </div>
      </section>
    </div>
  )
}
