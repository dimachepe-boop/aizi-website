import Link from 'next/link'
import HeroBlobs from '@/components/HeroBlobs'
import HeroTitle from '@/components/HeroTitle'
import RevealInit from '@/components/RevealInit'

const DIRECTIONS = [
  {
    href: '/agents',
    num: '01',
    title: 'ИИ АГЕНТЫ',
    desc: 'Сценарии агентов для отделов бизнеса: розница, e-commerce, бухгалтерия, HR. Агент готовит данные и показывает отклонения — решения принимает человек.',
    points: ['Агенты для отделов', 'Готовые платформы', 'Пилот за 30 дней'],
  },
  {
    href: '/bots',
    num: '02',
    title: 'ИИ БОТЫ',
    desc: 'Чат-боты для продаж и поддержки, голосовые агенты, HR- и документоботы. Принимают заявки, отвечают клиентам, снимают рутину с команды.',
    points: ['Продажи и поддержка', 'Голосовые агенты', 'Интеграции с CRM'],
  },
  {
    href: '/ai-practice',
    num: '03',
    title: 'ИИ ПРАКТИКА',
    desc: 'Десять проработанных тем, где ИИ уже экономит время и деньги: автоматизация, аналитика, контент, финансы. Реальные задачи, решения, результаты.',
    points: ['10 рабочих тем', 'Реальные кейсы', 'Без воды'],
  },
]

const STEPS = [
  { title: 'Аудит', desc: 'Изучаем процессы и данные компании. Находим, где бизнес теряет деньги: затраты, потери в аренде, слабые места в аналитике.' },
  { title: 'План', desc: 'Показываем, что можно улучшить и сколько это даст. Приоритизируем: с чего начать, какой эффект получите в первые 30 дней.' },
  { title: 'Внедрение', desc: 'Помогаем внедрить решение: модуль Hub, ИИ-агент под отдел или обучение команды. Пилот — 30 дней, эффект измеряем в цифрах.' },
]

export default function ConsultingPage() {
  return (
    <div className="min-h-screen">
      <RevealInit />
      {/* Hero */}
      <section className="section-dark py-24 px-6 relative overflow-hidden">
        <HeroBlobs />
        <div className="container mx-auto max-w-6xl relative z-10 text-center">
          <p className="text-sm text-gray-500 mb-6 tracking-widest uppercase animate-fade-up">
            Консалтинг и внедрение
          </p>
          <HeroTitle segments={[{ text: 'AIzi' }, { text: 'CONSULTING', color: '#FF6B4A' }]} className="text-4xl md:text-6xl font-bold tracking-tighter mb-6" ariaLabel="AIzi Consulting" oneLine />
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-fade-up delay-2">
            Найдём, где бизнес теряет деньги. Покажем, что можно улучшить. Поможем внедрить решение —
            от ИИ-агентов для отделов до обучения команды.
          </p>
          <div className="flex flex-wrap justify-center gap-4 animate-fade-up delay-3">
            <Link href="/#contact" className="inline-flex items-center gap-2 bg-ORANGE-500 text-white text-sm font-semibold px-8 py-4 rounded-full hover:bg-ORANGE-600 transition-all">
              Получить аудит бизнеса
            </Link>
            <Link href="/agents" className="inline-flex items-center gap-2 border border-white/20 text-white text-sm font-medium px-8 py-4 rounded-full hover:bg-white/10 transition-all">
              Смотреть агентов
            </Link>
          </div>
        </div>
      </section>

      {/* Три направления */}
      <section className="section-light py-24 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-14 scroll-reveal">
            <p className="text-sm text-ORANGE-600 font-bold uppercase tracking-widest mb-3">Направления</p>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Из чего состоит консалтинг</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Три инструмента под одной крышей — выбираем под задачу бизнеса, а не продаём всё подряд.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {DIRECTIONS.map((d, i) => (
              <Link
                key={i}
                href={d.href}
                className="card-light group p-8 bg-white hover:shadow-xl hover:border-ORANGE-500/40 transition-all block border border-transparent scroll-reveal"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <span className="text-ORANGE-500 font-bold text-sm">{d.num}</span>
                <h3 className="text-2xl font-bold text-black mt-2 mb-4">{d.title}</h3>
                <p className="text-gray-600 mb-6">{d.desc}</p>
                <ul className="space-y-2 mb-8">
                  {d.points.map((pt, j) => (
                    <li key={j} className="flex gap-3 text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 bg-ORANGE-500 rounded-full mt-2 shrink-0"></span>{pt}
                    </li>
                  ))}
                </ul>
                <span className="inline-flex items-center gap-2 bg-ORANGE-500 text-white text-sm font-medium px-5 py-2.5 rounded-full group-hover:bg-ORANGE-600 transition-all">
                  Подробнее →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Как работаем */}
      <section className="section-light py-24 px-6 bg-gray-50">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-12 scroll-reveal">Как мы работаем</h2>
          <div className="space-y-0">
            {STEPS.map((s, i) => (
              <div key={i} className="flex gap-6 scroll-reveal">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-ORANGE-500 text-white font-bold rounded-full flex items-center justify-center shrink-0">{i + 1}</div>
                  {i < STEPS.length - 1 && <div className="w-px flex-1 bg-gray-200 my-2"></div>}
                </div>
                <div className="pb-12">
                  <h3 className="text-xl font-bold text-black mb-2">{s.title}</h3>
                  <p className="text-gray-600 max-w-2xl">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark py-24 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Не знаете, с чего начать?
        </h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
          Начните с аудита: покажем, где теряются деньги, и предложим план. Это бесплатно и ни к чему не обязывает.
        </p>
        <Link href="/#contact" className="inline-flex items-center gap-2 bg-ORANGE-500 text-white text-sm font-semibold px-8 py-4 rounded-full hover:bg-ORANGE-600 transition-all">
          Получить аудит бизнеса
        </Link>
      </section>
    </div>
  )
}
