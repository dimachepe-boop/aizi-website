import { LAB_COURSES } from '@/lib/constants'
import EmailForm from '@/components/EmailForm'

export default function Lab() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero Lab */}
      <section className="px-4 py-12">
        <div className="container mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text text-center">
            Aizi Lab
          </h1>
          <p className="text-xl text-slate-300 mb-2">
            Обучение работе с искусственным интеллектом
          </p>
          <p className="text-slate-400 mb-8 max-w-2xl">
            Практические курсы для профессионалов, которые хотят использовать ИИ 
            в своей работе. Без воды — только рабочие инструменты и методики.
          </p>
        </div>
      </section>

      {/* Курсы */}
      <section className="px-4 py-12 bg-slate-900/30">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">Программы обучения</h2>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {LAB_COURSES.map((course) => (
              <div key={course.id} className="p-6 rounded-xl bg-slate-800/50 border border-slate-700 card-hover hover:border-purple-500/50">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs px-2 py-1 bg-purple-900/50 border border-purple-700 rounded">
                    {course.level}
                  </span>
                  <span className="text-xs text-slate-500">{course.duration}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{course.title}</h3>
                <p className="text-slate-400 text-sm mb-4">{course.description}</p>

                <button className="w-full bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors">
                  Узнать больше
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Для кого */}
      <section className="px-4 py-12">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">Кому подойдет</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 text-center border border-slate-800 rounded-xl">
              <div className="text-4xl mb-4">💼</div>
              <h3 className="font-semibold mb-2">Менеджеры</h3>
              <p className="text-sm text-slate-400">Автоматизация отчетности и рутинных задач</p>
            </div>

            <div className="p-6 text-center border border-slate-800 rounded-xl">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="font-semibold mb-2">Креативщики</h3>
              <p className="text-sm text-slate-400">Генерация идей и ускорение производства контента</p>
            </div>

            <div className="p-6 text-center border border-slate-800 rounded-xl">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="font-semibold mb-2">Аналитики</h3>
              <p className="text-sm text-slate-400">Работа с данными и построение прогнозов</p>
            </div>

            <div className="p-6 text-center border border-slate-800 rounded-xl">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="font-semibold mb-2">Предприниматели</h3>
              <p className="text-sm text-slate-400">Внедрение ИИ в свой бизнес с нуля</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-12">
        <div className="container mx-auto max-w-md">
          <div className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700">
            <EmailForm 
              source="lab"
              title="Записаться на курс"
              description="Оставьте email — сообщим о старте ближайших программ и бесплатных вебинарах"
              buttonText="Записаться"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
