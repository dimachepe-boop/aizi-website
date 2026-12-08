import Link from 'next/link'
import EmailForm from '@/components/EmailForm'

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Hero */}
      <section className="pt-28 pb-10 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3">
            ИИ-платформа с цифровыми ассистентами для бизнеса
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto mb-6">
            Aizi Hub — готовые B2B-решения для автоматизации процессов. 
            Aizi Lab — практическое обучение работе с искусственным интеллектом.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <Link 
              href="/hub"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
            >
              Aizi Hub — для бизнеса
            </Link>

            <Link 
              href="/lab"
              className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-medium px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 hover:border-slate-400 transition-colors"
            >
              Aizi Lab — обучение
            </Link>
          </div>
        </div>
      </section>

      {/* Статистика */}
      <section className="py-6 px-6 bg-slate-50 dark:bg-slate-800/50">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">35%</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Рост производительности</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">24/7</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Поддержка клиентов</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">100%</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Локальное развертывание</div>
            </div>
          </div>
        </div>
      </section>

      {/* Продукты */}
      <section className="py-8 px-6">
        <div className="container mx-auto">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2 text-center">
            Продукты Aizi
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 text-center mb-6">
            Единая платформа: инструменты для бизнеса и обучение
          </p>

          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <Link 
              href="/hub" 
              className="group p-5 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-all"
            >
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-3 text-lg">
                🏢
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Aizi Hub
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
                B2B-платформа для управления бизнесом. 6 модулей для автоматизации процессов.
              </p>
              <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 text-xs font-medium">
                Подробнее →
              </span>
            </Link>

            <Link 
              href="/lab" 
              className="group p-5 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-purple-500 transition-all"
            >
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-3 text-lg">
                🎓
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                Aizi Lab
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
                Практические курсы по работе с ИИ. От основ до автоматизации процессов.
              </p>
              <span className="inline-flex items-center gap-1 text-purple-600 dark:text-purple-400 text-xs font-medium">
                Подробнее →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ROI и Блог — компактные */}
      <section className="py-6 px-6 bg-slate-50 dark:bg-slate-800/50">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <Link 
              href="/calculator"
              className="group flex items-center gap-3 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-all"
            >
              <span className="text-2xl">🧮</span>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                  Рассчитать ROI
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Сколько сэкономит автоматизация
                </p>
              </div>
            </Link>

            <Link 
              href="/blog"
              className="group flex items-center gap-3 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-purple-500 transition-all"
            >
              <span className="text-2xl">📚</span>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-purple-600 transition-colors">
                  Читать блог
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Статьи о внедрении ИИ
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Форма связи */}
      <section id="contact" className="py-8 px-6">
        <div className="container mx-auto max-w-md">
          <div className="text-center mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              Свяжитесь с нами
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Ответим в течение часа в рабочее время
            </p>
          </div>

          <div className="p-5 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            <EmailForm 
              source="general"
              title=""
              description=""
              buttonText="Отправить"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
