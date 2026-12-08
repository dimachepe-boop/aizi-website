import Link from 'next/link'
import EmailForm from '@/components/EmailForm'

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Hero — как mdaudit.ru */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              ИИ-платформа с цифровыми ассистентами для бизнеса
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-3xl leading-relaxed">
              Aizi Hub — готовые B2B-решения для автоматизации процессов. 
              Aizi Lab — практическое обучение работе с искусственным интеллектом.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <Link 
                href="/hub"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg transition-colors"
              >
                Aizi Hub — для бизнеса
              </Link>

              <Link 
                href="/lab"
                className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium px-8 py-3 rounded-lg border border-slate-300 dark:border-slate-600 hover:border-slate-400 transition-colors"
              >
                Aizi Lab — обучение
              </Link>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link 
                href="/calculator"
                className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium hover:underline"
              >
                🧮 Рассчитать ROI от ИИ →
              </Link>

              <Link 
                href="/blog"
                className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 font-medium hover:underline"
              >
                📚 Читать блог →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Статистика — как у mdaudit "35% рост производительности" */}
      <section className="py-16 px-6 bg-slate-50 dark:bg-slate-800/50">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">6</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Модулей в Aizi Hub</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">35%</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Рост производительности</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">24/7</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Поддержка клиентов</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">100%</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Локальное развертывание</div>
            </div>
          </div>
        </div>
      </section>

      {/* Продукты — как "Продукты MD Audit" */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 text-center">
            Продукты Aizi
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-center mb-12 max-w-2xl mx-auto">
            Единая платформа: инструменты для бизнеса и обучение для профессионалов
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Aizi Hub */}
            <div className="p-8 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-6 text-xl">
                🏢
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Aizi Hub
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                B2B-платформа для управления бизнесом. 6 модулей: Cost Control, 
                Profit, Rent Control, HR Hunter, VM, Priority. Локальное развертывание, 
                Excel-интеграция, мультитенантность.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  Управление затратами и прибылью
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  HR-рекрутинг и управление персоналом
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  Визуальный мерчандайзинг
                </li>
              </ul>
              <Link 
                href="/hub"
                className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium hover:gap-3 transition-all"
              >
                Подробнее →
              </Link>
            </div>

            {/* Aizi Lab */}
            <div className="p-8 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-6 text-xl">
                🎓
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Aizi Lab
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                Практические курсы по работе с ИИ. От основ промпт-инжиниринга 
                до автоматизации сложных бизнес-процессов. Для менеджеров, 
                аналитиков, маркетологов и предпринимателей.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
                  Основы ИИ для профессионалов
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
                  Промпт-инжиниринг и автоматизация
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
                  Рабочие инструменты без воды
                </li>
              </ul>
              <Link 
                href="/lab"
                className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 font-medium hover:gap-3 transition-all"
              >
                Подробнее →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ИИ-Консалтинг — как у mdaudit */}
      <section className="py-20 px-6 bg-slate-50 dark:bg-slate-800/50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 text-center">
            Услуги ИИ-консалтинга
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-center mb-12 max-w-2xl mx-auto">
            Берем на себя весь цикл ИИ-проектов: от стратегии до внедрения
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-slate-900 dark:text-white mb-3">Дорожная карта ИИ</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Оцениваем текущую зрелость, формируем приоритеты и составляем поэтапный план внедрения ИИ.
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-slate-900 dark:text-white mb-3">Разработка ИИ-агентов</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Проектируем цифровых ассистентов под ваши процессы, подключаем к данным и запускаем пилот.
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-slate-900 dark:text-white mb-3">Быстрая разработка</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Создаем веб-сервисы и мобильные приложения под задачи бизнеса без долгих циклов.
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-slate-900 dark:text-white mb-3">Self-hosted инфраструктура</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Разворачиваем LLM и ИИ-агентов в вашем контуре: от архитектуры до поддержки.
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-slate-900 dark:text-white mb-3">Доступ к ИИ-сервисам</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Организуем работу с OpenAI, Anthropic и другими провайдерами с комплаенсом.
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-slate-900 dark:text-white mb-3">Бесплатные промпты</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Подборка готовых промптов для ассистентов — поможет быстрее стартовать с ИИ.
              </p>
            </div>
          </div>
        </div>
      </section>

            {/* Калькулятор ROI и Блог */}
      <section className="px-6 py-12">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Калькулятор ROI */}
            <Link 
              href="/calculator"
              className="group p-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl text-white hover:shadow-xl transition-all"
            >
              <div className="text-4xl mb-4">🧮</div>
              <h3 className="text-2xl font-bold mb-3">Рассчитать ROI от ИИ</h3>
              <p className="text-blue-100 mb-6">
                Узнайте, сколько ваш бизнес может сэкономить с помощью автоматизации процессов
              </p>
              <span className="inline-flex items-center gap-2 font-medium group-hover:gap-3 transition-all">
                Открыть калькулятор
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>

            {/* Блог */}
            <Link 
              href="/blog"
              className="group p-8 bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl text-white hover:shadow-xl transition-all"
            >
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-2xl font-bold mb-3">Читать блог</h3>
              <p className="text-purple-100 mb-6">
                Практические статьи о внедрении ИИ, промпт-инжиниринге и автоматизации
              </p>
              <span className="inline-flex items-center gap-2 font-medium group-hover:gap-3 transition-all">
                Перейти к статьям
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

{/* Форма связи */}
      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto max-w-lg">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Свяжитесь с нами
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Оставьте заявку — обсудим задачи вашего бизнеса
            </p>
          </div>

          <div className="p-8 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            <EmailForm 
              source="general"
              title=""
              description=""
              buttonText="Отправить заявку"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
