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
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
            О команде
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Создаём инструменты, которые реально работают
          </p>
        </div>
      </section>

      {/* Основатель */}
      <section className="px-6 py-6">
        <div className="container mx-auto max-w-md">
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3 text-2xl">
              👨‍💼
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-1">
              Дмитрий Дегтярев
            </h3>
            <p className="text-xs text-blue-600 dark:text-blue-400 mb-3">
              Основатель и CEO
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              Предприниматель и разработчик. Создал Aizi Hub для автоматизации собственного бизнеса.
            </p>
            <div className="flex justify-center gap-3">
              <a
                href="https://t.me/AI_on_easy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
              >
                Telegram
              </a>
              <a
                href="mailto:dimachepe@gmail.com"
                className="text-xs text-slate-600 dark:text-slate-400 hover:underline"
              >
                Email
              </a>
            </div>
          </div>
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

      {/* CTA */}
      <section className="px-6 py-6">
        <div className="container mx-auto text-center">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-colors"
          >
            Обсудить проект
          </Link>
        </div>
      </section>
    </div>
  )
}
