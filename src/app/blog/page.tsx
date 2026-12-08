import Link from 'next/link'

const POSTS = [
  {
    id: 'ai-roi-2025',
    title: 'Как считать ROI от внедрения ИИ',
    excerpt: 'Разбираемся, как оценить окупаемость ИИ-проектов',
    date: '2025-01-15',
    category: 'Бизнес',
    readTime: '8 мин'
  },
  {
    id: 'prompt-engineering-basics',
    title: 'Промпт-инжиниринг для менеджеров',
    excerpt: '10 техник составления запросов к нейросетям',
    date: '2025-01-10',
    category: 'Обучение',
    readTime: '12 мин'
  },
  {
    id: 'ai-hr-recruiting',
    title: 'ИИ в HR: автоматизация поиска',
    excerpt: 'Как нейросети помогают скринить резюме',
    date: '2025-01-05',
    category: 'HR',
    readTime: '6 мин'
  },
  {
    id: 'local-ai-vs-cloud',
    title: 'Локальный ИИ vs Облако',
    excerpt: 'Что выбрать для бизнеса в 2025',
    date: '2024-12-28',
    category: 'Технологии',
    readTime: '10 мин'
  },
  {
    id: 'ai-retail-cases',
    title: '5 кейсов ИИ в ритейле',
    excerpt: 'От прогноза спроса до мерчандайзинга',
    date: '2024-12-20',
    category: 'Кейсы',
    readTime: '15 мин'
  },
  {
    id: 'ai-myths',
    title: '5 мифов об ИИ в бизнесе',
    excerpt: 'Заблуждения, которые мешают расти',
    date: '2024-12-15',
    category: 'Мнение',
    readTime: '7 мин'
  }
]

export default function BlogPage() {
  return (
    <div className="min-h-screen pt-24 pb-8">
      {/* Hero */}
      <section className="px-6 py-8">
        <div className="container mx-auto text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Блог Aizi
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Практические статьи о внедрении ИИ в бизнес
          </p>
        </div>
      </section>

      {/* Статьи */}
      <section className="px-6 py-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {POSTS.map((post) => (
              <article
                key={post.id}
                className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {post.readTime}
                  </span>
                </div>

                <h2 className="font-bold text-slate-900 dark:text-white mb-1 text-sm">
                  {post.title}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <time className="text-xs text-slate-500 dark:text-slate-400">
                    {new Date(post.date).toLocaleDateString('ru-RU', {
                      day: 'numeric',
                      month: 'short'
                    })}
                  </time>
                  <span className="text-blue-600 dark:text-blue-400 text-xs font-medium">
                    Читать →
                  </span>
                </div>
              </article>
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
            Подписаться на рассылку
          </Link>
        </div>
      </section>
    </div>
  )
}
