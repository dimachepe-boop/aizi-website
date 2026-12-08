import Link from 'next/link'

const TEAM = [
  {
    id: 'dmitry',
    name: 'Дмитрий Дегтярев',
    role: 'Основатель и CEO',
    photo: '/team/dmitry.jpg',
    bio: 'Предприниматель и разработчик. Создал Aizi Hub для автоматизации собственного бизнеса, теперь помогает другим компаниям внедрять ИИ.',
    skills: ['Стратегия', 'Разработка', 'B2B продажи'],
    socials: {
      telegram: 'https://t.me/AI_on_easy',
      email: 'dimachepe@gmail.com'
    }
  },
  {
    id: 'ai-team',
    name: 'Команда Aizi',
    role: 'Разработка и внедрение',
    photo: '/team/team.jpg',
    bio: 'Команда инженеров и аналитиков, которые развивают платформу и помогают клиентам с внедрением. Каждый проект ведёт персональный менеджер.',
    skills: ['Python', 'Next.js', 'Интеграции', 'Поддержка'],
    socials: {
      telegram: 'https://t.me/AI_on_easy',
      email: 'hello@aizi.ru'
    }
  }
]

const VALUES = [
  {
    icon: '🎯',
    title: 'Практичность',
    description: 'Не продаём "магию ИИ", а решаем конкретные задачи бизнеса с измеримым результатом.'
  },
  {
    icon: '🔒',
    title: 'Безопасность',
    description: 'Данные клиентов хранятся локально, шифруются и не покидают контур компании.'
  },
  {
    icon: '⚡',
    title: 'Скорость',
    description: 'Запускаем пилоты за недели, а не месяцы. Быстро тестируем и масштабируем.'
  },
  {
    icon: '🤝',
    title: 'Партнёрство',
    description: 'Работаем как часть вашей команды — от аудита до обучения сотрудников.'
  }
]

export default function TeamPage() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero */}
      <section className="px-6 py-12">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 text-center">
            О команде Aizi
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Мы создаём инструменты, которые реально работают. Без маркетинговой шелухи — только результат.
          </p>
        </div>
      </section>

      {/* Команда */}
      <section className="px-6 py-12">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {TEAM.map((member) => (
              <div
                key={member.id}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden"
              >
                {/* Фото-заглушка */}
                <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-6xl text-white/80">
                    {member.id === 'dmitry' ? '👨‍💼' : '👥'}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
                    {member.role}
                  </p>

                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed">
                    {member.bio}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <a
                      href={member.socials.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                      </svg>
                      Telegram
                    </a>
                    <a
                      href={`mailto:${member.socials.email}`}
                      className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm font-medium hover:underline"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      Email
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ценности */}
      <section className="px-6 py-12 bg-slate-50 dark:bg-slate-800/50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12 text-center">
            Наши ценности
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 text-center"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-12">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 text-center">
            Хотите работать с нами?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-xl mx-auto">
            Расскажите о вашей задаче — предложим решение и смету в течение дня
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg transition-colors"
          >
            Обсудить проект
          </Link>
        </div>
      </section>
    </div>
  )
}
