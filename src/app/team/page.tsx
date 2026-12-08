import Link from 'next/link'

const VALUES = [
  { icon: '🎯', title: 'Практичность', desc: 'Решаем конкретные задачи с измеримым результатом' },
  { icon: '🔒', title: 'Безопасность', desc: 'Данные хранятся локально, шифруются' },
  { icon: '⚡', title: 'Скорость', desc: 'Пилоты за недели, не месяцы' },
  { icon: '🤝', title: 'Партнёрство', desc: 'Работаем как часть вашей команды' }
]

export default function TeamPage() {
  return (
    <div className="min-h-screen pt-24 pb-8">
      {/* Hero */}
      <section className="px-6 py-8">
        <div className="container mx-auto text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3 text-center">
            О команде
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto mb-6 text-center">
            Создаём инструменты, которые реально работают
          </p>
        </div>
      </section>

      {/* Ценности */}
      <section className="px-6 py-6 bg-slate-50 dark:bg-slate-800/50">
        <div className="container mx-auto">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 text-center">
            Наши ценности
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {VALUES.map((v) => (
              <div key={v.title} className="text-center p-3">
                <div className="text-2xl mb-1">{v.icon}</div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white mb-1">
                  {v.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Контакты */}
      <section className="px-6 py-6">
        <div className="container mx-auto text-center">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 text-center">
            Контакты
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://t.me/AI_on_easy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
              Telegram
            </a>
            <a
              href="mailto:dimachepe@gmail.com"
              className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-medium px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 hover:border-slate-400 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
