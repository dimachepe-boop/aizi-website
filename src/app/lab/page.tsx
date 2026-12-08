import Link from 'next/link'
import EmailForm from '@/components/EmailForm'

const COURSES = [
  {
    id: 'basics',
    title: 'Основы ИИ для профессионалов',
    description: 'Базовый курс по работе с нейросетями для повседневных задач',
    level: 'Начальный',
    duration: '2 недели',
    icon: '🎯'
  },
  {
    id: 'prompts',
    title: 'Промпт-инжиниринг',
    description: 'Как эффективно общаться с ИИ для получения точных результатов',
    level: 'Средний',
    duration: '1 неделя',
    icon: '✍️'
  },
  {
    id: 'automation',
    title: 'Автоматизация workflows',
    description: 'Настройка автоматических процессов с помощью ИИ-инструментов',
    level: 'Продвинутый',
    duration: '3 недели',
    icon: '⚡'
  }
]

const AUDIENCE = [
  { icon: '💼', title: 'Менеджеры', desc: 'Автоматизация отчетности и рутинных задач' },
  { icon: '🎨', title: 'Креативщики', desc: 'Генерация идей и ускорение контента' },
  { icon: '📊', title: 'Аналитики', desc: 'Работа с данными и прогнозы' },
  { icon: '🚀', title: 'Предприниматели', desc: 'Внедрение ИИ в бизнес с нуля' }
]

export default function LabPage() {
  return (
    <div className="min-h-screen pt-24 pb-8">
      {/* Hero */}
      <section className="px-6 py-8">
        <div className="container mx-auto text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3 text-center">
            Aizi Lab
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Практические курсы по работе с искусственным интеллектом. Без воды — только рабочие инструменты.
          </p>
        </div>
      </section>

      {/* Курсы */}
      <section className="px-6 py-6">
        <div className="container mx-auto">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 text-center">
            Программы обучения
          </h2>

          <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {COURSES.map((course) => (
              <div
                key={course.id}
                className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4"
              >
                <div className="text-2xl mb-2">{course.icon}</div>

                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full">
                    {course.level}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {course.duration}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 dark:text-white mb-1 text-sm">
                  {course.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
                  {course.description}
                </p>

                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-medium py-2 px-4 rounded-lg transition-colors">
                  Узнать больше
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Для кого */}
      <section className="px-6 py-6 bg-slate-50 dark:bg-slate-800/50">
        <div className="container mx-auto">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 text-center">
            Кому подойдет
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {AUDIENCE.map((item) => (
              <div key={item.title} className="text-center p-3">
                <div className="text-2xl mb-1">{item.icon}</div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-6">
        <div className="container mx-auto max-w-md">
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
            <EmailForm 
              source="lab"
              title="Записаться на курс"
              description="Сообщим о старте ближайших программ"
              buttonText="Записаться"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
