import Link from 'next/link'

const PLANS = [
  {
    id: 'starter',
    name: 'Старт',
    description: 'Для малого бизнеса (до 20 сотрудников). Быстрый запуск первого модуля.',
    features: [
      '1 модуль на выбор',
      'До 5 пользователей',
      'Базовая настройка',
      'Excel импорт/экспорт',
      'Email поддержка',
      'Обновления 3 мес'
    ],
    limitations: [
      'Без кастомных интеграций',
      'Без выделенного менеджера'
    ],
    cta: 'Обсудить',
    popular: false
  },
  {
    id: 'business',
    name: 'Бизнес',
    description: 'Для среднего бизнеса (20-100 сотрудников). Полная платформа с интеграциями.',
    features: [
      'Все 6 модулей',
      'До 50 пользователей',
      'Кастомная настройка',
      'Интеграция с 1С/CRM',
      'Выделенный менеджер',
      'Обучение команды (8 ч)',
      'Обновления 12 мес'
    ],
    limitations: [],
    cta: 'Обсудить',
    popular: true
  },
  {
    id: 'enterprise',
    name: 'Корпорация',
    description: 'Для крупных компаний (100+ сотрудников). On-premise, кастомная разработка.',
    features: [
      'Неограниченно модулей',
      'Неограниченно пользователей',
      'On-premise развертывание',
      'Кастомная разработка',
      'SLA 99.9%',
      'Выделенная команда',
      'Обучение и сертификация',
      'Пожизненные обновления'
    ],
    limitations: [],
    cta: 'Связаться',
    popular: false
  }
]

const ADDONS = [
  { name: 'Дополнительный модуль' },
  { name: 'Интеграция с внешней системой' },
  { name: 'Кастомный отчёт/дашборд' },
  { name: 'Дополнительное обучение' },
  { name: 'Миграция данных из старой системы' }
]

export default function PricingPage() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero */}
      <section className="px-6 py-8">
        <div className="container mx-auto text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Тарифы
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Три варианта для разного масштаба бизнеса. Точную стоимость рассчитываем индивидуально после аудита.
          </p>
        </div>
      </section>

      {/* Тарифы */}
      <section className="px-6 py-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`relative bg-white dark:bg-slate-800 rounded-xl border-2 ${
                  plan.popular
                    ? 'border-blue-500 shadow-lg'
                    : 'border-slate-200 dark:border-slate-700'
                } overflow-hidden`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                    ПОПУЛЯРНЫЙ
                  </div>
                )}

                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 text-center">
                    {plan.name}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 text-center">
                    {plan.description}
                  </p>

                  <ul className="space-y-2 mb-4">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-xs">
                        <svg className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-slate-600 dark:text-slate-300">{feature}</span>
                      </li>
                    ))}
                    {plan.limitations.map((limitation) => (
                      <li key={limitation} className="flex items-start gap-2 text-xs opacity-50">
                        <svg className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="text-slate-500 dark:text-slate-400">{limitation}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/#contact"
                    className={`block w-full text-center text-sm font-medium py-2 px-4 rounded-lg transition-colors ${
                      plan.popular
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-600'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Дополнительные услуги */}
      <section className="px-6 py-6 bg-slate-50 dark:bg-slate-800/50">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 text-center">
            Дополнительные услуги
          </h2>

          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 divide-y divide-slate-200 dark:divide-slate-700">
            {ADDONS.map((addon) => (
              <div key={addon.name} className="p-4 text-center text-sm text-slate-600 dark:text-slate-300">
                {addon.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-6">
        <div className="container mx-auto text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Не знаете, какой тариф подходит?
          </p>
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
