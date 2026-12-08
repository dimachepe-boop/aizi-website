import Link from 'next/link'

const POSTS = [
  {
    id: 'ai-roi-2025',
    title: 'Как считать ROI от внедрения ИИ: практическое руководство',
    excerpt: 'Разбираемся, как оценить окупаемость ИИ-проектов: от аудита процессов до расчета экономии на примере реальных кейсов.',
    date: '2025-01-15',
    category: 'Бизнес',
    readTime: '8 мин',
    slug: 'ai-roi-2025'
  },
  {
    id: 'prompt-engineering-basics',
    title: 'Промпт-инжиниринг для менеджеров: 10 техник, которые работают',
    excerpt: 'Практические приемы составления запросов к нейросетям для повседневных бизнес-задач: от анализа документов до генерации отчетов.',
    date: '2025-01-10',
    category: 'Обучение',
    readTime: '12 мин',
    slug: 'prompt-engineering-basics'
  },
  {
    id: 'ai-hr-recruiting',
    title: 'ИИ в HR: как автоматизировать поиск кандидатов без потери качества',
    excerpt: 'Как нейросети помогают скринить резюме, проводить первичные собеседования и сокращать время найма на 40%.',
    date: '2025-01-05',
    category: 'HR',
    readTime: '6 мин',
    slug: 'ai-hr-recruiting'
  },
  {
    id: 'local-ai-vs-cloud',
    title: 'Локальный ИИ vs Облако: что выбрать для бизнеса в 2025',
    excerpt: 'Сравниваем подходы к развертыванию ИИ: безопасность, стоимость, скорость внедрения и требования к инфраструктуре.',
    date: '2024-12-28',
    category: 'Технологии',
    readTime: '10 мин',
    slug: 'local-ai-vs-cloud'
  },
  {
    id: 'ai-retail-cases',
    title: '5 кейсов внедрения ИИ в ритейле: от прогноза спроса до мерчандайзинга',
    excerpt: 'Реальные примеры использования нейросетей в рознице: оптимизация запасов, персонализация предложений, визуальный мерчандайзинг.',
    date: '2024-12-20',
    category: 'Кейсы',
    readTime: '15 мин',
    slug: 'ai-retail-cases'
  },
  {
    id: 'ai-myths',
    title: '5 мифов об ИИ в бизнесе, которые мешают вам расти',
    excerpt: 'Развенчиваем популярные заблуждения: от "ИИ заменит людей" до "это слишком дорого для малого бизнеса".',
    date: '2024-12-15',
    category: 'Мнение',
    readTime: '7 мин',
    slug: 'ai-myths'
  }
]

export default function BlogPage() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero */}
      <section className="px-6 py-12">
        <div className="container mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 text-center">
            Блог Aizi
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl">
            Практические статьи о внедрении ИИ в бизнес, промпт-инжиниринге и автоматизации процессов
          </p>
        </div>
      </section>

      {/* Фильтры */}
      <section className="px-6 py-6 border-b border-slate-200 dark:border-slate-700">
        <div className="container mx-auto flex flex-wrap gap-3">
          {['Все', 'Бизнес', 'Обучение', 'HR', 'Технологии', 'Кейсы', 'Мнение'].map((cat) => (
            <button
              key={cat}
              className="px-4 py-2 rounded-full text-sm font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Статьи */}
      <section className="px-6 py-12">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {POSTS.map((post) => (
              <article
                key={post.id}
                className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-xl hover:shadow-slate-900/5 dark:hover:shadow-black/20 transition-all"
              >
                {/* Заглушка для изображения */}
                <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-4xl text-white/80">{post.category === 'Бизнес' ? '📊' : post.category === 'Обучение' ? '🎓' : post.category === 'HR' ? '👥' : post.category === 'Технологии' ? '⚙️' : post.category === 'Кейсы' ? '💼' : '💡'}</span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full font-medium">
                      {post.category}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 text-center">
                    {post.title}
                  </h2>

                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <time className="text-xs text-slate-500 dark:text-slate-400">
                      {new Date(post.date).toLocaleDateString('ru-RU', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </time>
                    <span className="text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
                      Читать →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-12 bg-slate-50 dark:bg-slate-800/50">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 text-center">
            Хотите больше материалов?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-xl mx-auto">
            Подпишитесь на рассылку — присылаем лучшие статьи раз в неделю, без спама
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg transition-colors"
          >
            Подписаться на рассылку
          </Link>
        </div>
      </section>
    </div>
  )
}
