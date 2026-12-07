import Link from 'next/link'
import EmailForm from '@/components/EmailForm'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero — компактный, как на mdaudit.ru */}
      <section className="pt-40 pb-24 px-6">
        <div className="container mx-auto">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-medium rounded-full mb-6">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
              Платформа готова к использованию
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              Искусственный интеллект<br />
              <span className="text-blue-600 dark:text-blue-400">для вашего бизнеса</span>
            </h1>

            <p className="text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl leading-relaxed">
              Готовые B2B-решения для автоматизации процессов и практические 
              курсы для профессионалов. Запуск за дни, не месяцы.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link 
                href="/hub"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-xl transition-all shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 hover:-translate-y-0.5"
              >
                Aizi Hub — для бизнеса
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>

              <Link 
                href="/lab"
                className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium px-8 py-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition-all"
              >
                Aizi Lab — обучение
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Преимущества — компактные карточки */}
      <section className="py-20 px-6 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Быстрый старт</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                Готовые решения без долгой разработки. Внедрение за дни, а не месяцы.
              </p>
            </div>

            <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Практический подход</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                Реальные инструменты, которые работают с первого дня. Без воды.
              </p>
            </div>

            <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Поддержка 24/7</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                Помогаем на каждом этапе: от выбора решения до полного внедрения.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Продукты */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Два направления платформы
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Выберите подходящее решение для ваших задач
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Link 
              href="/hub" 
              className="group p-10 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all hover:shadow-xl hover:shadow-blue-600/10"
            >
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-6 text-2xl">
                🏢
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Aizi Hub
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                B2B-платформа для автоматизации бизнеса. 6 модулей: 
                Cost Control, Profit, Rent, HR Hunter, VM, Priority.
              </p>
              <span className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium">
                Подробнее
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>

            <Link 
              href="/lab" 
              className="group p-10 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-purple-500 dark:hover:border-purple-500 transition-all hover:shadow-xl hover:shadow-purple-600/10"
            >
              <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mb-6 text-2xl">
                🎓
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                Aizi Lab
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                Практические курсы по работе с ИИ. От основ промпт-инжиниринга 
                до автоматизации сложных процессов.
              </p>
              <span className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 font-medium">
                Подробнее
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Форма связи */}
      <section id="contact" className="py-24 px-6 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto max-w-lg">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Оставайтесь на связи
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Сообщим о запуске новых продуктов и курсов
            </p>
          </div>

          <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl shadow-slate-900/5">
            <EmailForm 
              source="general"
              title=""
              description=""
              buttonText="Подписаться"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
