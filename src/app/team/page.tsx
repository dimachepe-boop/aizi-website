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
            О нас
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

      {/* CTA */}
      <section className="px-6 py-6">
        <div className="container mx-auto text-center">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
          >
            Связаться с нами
          </Link>
        </div>
      </section>
    </div>
  )
}
