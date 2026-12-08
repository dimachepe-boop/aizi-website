import Link from 'next/link'

const PLANS = [
  {
    id: 'starter',
    name: 'Старт',
    price: '150 000',
    priceNote: 'разово + 10 000 ₽/мес поддержка',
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
    cta: 'Начать',
    popular: false
  },
  {
    id: 'business',
    name: 'Бизнес',
    price: '500 000',
    priceNote: 'разово + 25 000 ₽/мес поддержка',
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
    cta: 'Выбрать',
    popular: true
  },
  {
    id: 'enterprise',
    name: 'Корпорация',
    price: 'от 1 500 000',
    priceNote: 'индивидуальные условия',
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
  { name: 'Дополнительный модуль', price: '50 000 ₽' },
  { name: 'Интеграция с внешней системой', price: 'от 30 000 ₽' },
  { name: 'Кастомный отчёт/дашборд', price: '20 000 ₽' },
  { name: 'Дополнительное обучение (час)', price: '5 000 ₽' },
  { name: 'Миграция данных из старой системы', price: 'от 40 000 ₽' }
]

export default function PricingPage() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero */}
      <section className="px-6 py-12">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 text-center">
            Тарифы и цены
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Прозрачное ценообразование. Без скрытых платежей и неожиданных доплат.
          </p>
        </div>
      </section>

      {/* Тарифы */}
      <section className="px-6 py-12">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`relative bg-white dark:bg-slate-800 rounded-2xl border-2 ${
                  plan.popular
                    ? 'border-blue-500 shadow-xl shadow-blue-600/10'
                    : 'border-slate-200 dark:border-slate-700'
                } overflow-hidden`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg">
                    ПОПУЛЯРНЫЙ
                  </div>
                )}

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                    {plan.name}
                  </h3>

                  <div className="mb-4">
                    <span className="text-4xl font-bold text-slate-900 dark:text-white">
                      {plan.price} ₽
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 text-sm block mt-1">
                      {plan.priceNote}
                    </span>
                  </div>

                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
                    {plan.description}
                  </p>

                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-slate-600 dark:text-slate-300">{feature}</span>
                      </li>
                    ))}
                    {plan.limitations.map((limitation) => (
                      <li key={limitation} className="flex items-start gap-3 text-sm opacity-50">
                        <svg className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="text-slate-500 dark:text-slate-400">{limitation}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/#contact"
                    className={`block w-full text-center font-medium py-3 px-6 rounded-lg transition-colors ${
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
      <section className="px-6 py-12 bg-slate-50 dark:bg-slate-800/50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">
            Дополнительные услуги
          </h2>

          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            {ADDONS.map((addon, idx) => (
              <div
                key={addon.name}
                className={`flex items-center justify-between p-6 ${
                  idx !== ADDONS.length - 1 ? 'border-b border-slate-200 dark:border-slate-700' : ''
                }`}
              >
                <span className="text-slate-900 dark:text-white">{addon.name}</span>
                <span className="font-bold text-blue-600 dark:text-blue-400">{addon.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ CTA */}
      <section className="px-6 py-12">
        <div className="container mx-auto text-center">
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            Есть вопросы о тарифах?
          </p>
          <Link
            href="/faq"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            Читать FAQ →
          </Link>
        </div>
      </section>
    </div>
  )
}
