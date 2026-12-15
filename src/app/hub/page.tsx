'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import EmailForm from '@/components/EmailForm'
import HeroBlobs from '@/components/HeroBlobs'
import Decor from '@/components/Decor'

const MODULES = [
  { id: 'cost', name: 'Cost Control', version: 'v1.5', description: 'Управление затратами', stat: '-30%', statLabel: 'к затратам', demoUrl: '/demos/cost.html' },
  { id: 'profit', name: 'Profit', version: 'v4.3', description: 'Анализ прибыльности', stat: '+25%', statLabel: 'к прибыли', demoUrl: '/demos/profit.html' },
  { id: 'rent', name: 'Rent Control', version: 'v2.0', description: 'Управление арендой', stat: '100%', statLabel: 'контроль', demoUrl: '/demos/rent.html' },
  { id: 'hr', name: 'HR Hunter', version: 'v7.3', description: 'Рекрутинг', stat: '-40%', statLabel: 'ко времени найма', demoUrl: '/demos/hr.html' },
  { id: 'vm', name: 'VM Demo', version: 'Demo', description: 'Мерчандайзинг', stat: '2x', statLabel: 'скорость', demoUrl: '/demos/vm.html' },
  { id: 'priority', name: 'Priority', version: 'v1.1', description: 'Задачи с AI', stat: '+50%', statLabel: 'продуктивность', demoUrl: '/demos/portal.html' },
]

export default function HubPage() {
  const [activeDemo, setActiveDemo] = useState<typeof MODULES[0] | null>(null)

  const onTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -6
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 6
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`
  }
  const offTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = ''
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('.scroll-reveal').forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero — тёмный с декором */}
      <section className="section-dark py-32 px-6 relative overflow-hidden">
        <Decor variant="white" />
        <HeroBlobs />
        <div className="container mx-auto max-w-6xl relative z-10 text-center">
          <p className="text-sm text-gray-500 mb-6 tracking-widest uppercase animate-fade-up">
            B2B-платформа
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6" aria-label="AIzi Hub">
            {'AIzi Hub'.split('').map((ch, i) => (
              <span key={i} className="hero-letter text-white" style={{ animationDelay: `${0.1 + i * 0.06}s` }}>{ch === ' ' ? '\u00A0' : ch}</span>
            ))}
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto animate-fade-up delay-2">
            Операционная система бизнеса: затраты, прибыль, аренда, команда и задачи — в одном окне с ИИ-аналитикой. Регистрация и доступ за один день, работает в браузере.
          </p>
        </div>
      </section>


      {/* Почему Hub — боли бизнеса */}
      <section className="section-light py-24 px-6 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-14 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-black">Почему бизнес теряет деньги</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Типичная картина в компании до внедрения Hub</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'Затраты размазаны по таблицам', desc: 'Excel-файлы, чеки в мессенджерах, договоры в папках. Ни один человек не видит полной картины расходов компании.' },
              { title: 'Прибыль считается раз в квартал', desc: 'К моменту, когда бухгалтерия закрывает период, узнать о проблеме уже поздно: деньги потрачены.' },
              { title: 'Аренда растёт незаметно', desc: 'Каникулы по договору закончились, ставка проиндексировалась, лишние метры пустуют — и никто не заметил.' },
              { title: 'Решения принимаются на ощущениях', desc: 'Нет единой панели: владелец спрашивает цифры у менеджеров, каждый приносит свою версию.' },
            ].map((item, idx) => (
              <div key={idx} className="card-light p-8 bg-white scroll-reveal" style={{ animationDelay: `${idx * 0.08}s` }}>
                <h3 className="text-lg font-bold text-black mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 scroll-reveal">
            <div className="card-dark p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="text-2xl font-bold text-white mb-2">Hub собирает всё в одну систему</div>
                <p className="text-gray-400 text-sm max-w-xl">Каждый модуль закрывает одну зону: затраты, прибыль, аренду, людей, задачи. Данные связываются между модулями — вы видите не отчёты, а причинно-следственные связи.</p>
              </div>
              <Link href="#contact" className="btn-primary text-sm font-medium px-8 py-4 whitespace-nowrap">Обсудить внедрение</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Для кого */}
      <section className="section-light py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-14 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-black">Для какого бизнеса</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Hub масштабируется от одной точки до сети</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { name: 'Ритейл и сети', mod: 'Rent + VM + Profit' },
              { name: 'Арендодатели', mod: 'Rent + Cost Control' },
              { name: 'Общепит', mod: 'Cost + Profit' },
              { name: 'Производство', mod: 'Cost + Priority' },
              { name: 'Услуги и аутсорс', mod: 'HR Hunter + Profit' },
            ].map((b, idx) => (
              <div key={idx} className="card-light p-6 text-center scroll-reveal" style={{ animationDelay: `${idx * 0.07}s` }}>
                <div className="text-base font-bold text-black mb-2">{b.name}</div>
                <div className="text-xs text-gray-500">{b.mod}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Как это работает */}
      <section className="section-dark py-24 px-6 relative overflow-hidden">
        <Decor variant="gray" position="bottom-left" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-14 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">Как это работает</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Три уровня системы</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { num: '01', title: 'Данные', desc: 'Загрузка из Excel, 1С и ваших учётных систем. Подключение занимает дни, а не месяцы — не нужно менять привычный учёт.' },
              { num: '02', title: 'Модули', desc: 'Каждый модуль обрабатывает свою зону: видит перерасходы, считает маржу по направлениям, следит за договорами аренды и дедлайнами.' },
              { num: '03', title: 'ИИ-выводы', desc: 'Система не просто показывает цифры: она подсвечивает аномалии, объясняет отклонения и предлагает действия — владельцу остаётся принять решение.' },
            ].map((s, idx) => (
              <div key={idx} className="card-dark p-8 scroll-reveal" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="text-3xl font-bold mb-4" style={{color: '#FF6B4A'}}>{s.num}</div>
                <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Статистика — светлая секция для контраста */}
      <section className="section-light py-24 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center scroll-reveal">
              <div className="text-4xl md:text-5xl font-bold text-black mb-2">6</div>
              <div className="text-sm text-gray-500">модулей</div>
            </div>
            <div className="text-center scroll-reveal delay-1">
              <div className="text-4xl md:text-5xl font-bold text-black mb-2">35%</div>
              <div className="text-sm text-gray-500">рост эффективности</div>
            </div>
            <div className="text-center scroll-reveal delay-2">
              <div className="text-4xl md:text-5xl font-bold text-black mb-2">24/7</div>
              <div className="text-sm text-gray-500">поддержка</div>
            </div>
            <div className="text-center scroll-reveal delay-3">
              <div className="text-4xl md:text-5xl font-bold text-black mb-2">1 день</div>
              <div className="text-sm text-gray-500">до первого доступа</div>
            </div>
          </div>
        </div>
      </section>

      {/* Модули — тёмная секция */}
      <section className="section-dark py-32 px-6 relative overflow-hidden">
        <Decor variant="gray" position="top-right" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">Модули</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Каждое демо — работающий интерфейс в режиме просмотра. Откройте, потыкайте, представьте эти экраны с цифрами вашего бизнеса.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULES.map((mod, idx) => (
              <div
                key={mod.id}
                className="card-dark group p-8 scroll-reveal text-center transition-transform duration-200 will-change-transform"
                style={{ animationDelay: `${idx * 0.1}s`, transformStyle: 'preserve-3d' }}
                onMouseMove={onTilt}
                onMouseLeave={offTilt}
              >
                <div className="flex items-center justify-center gap-2 mb-6">
                  <span className="text-xs px-3 py-1 bg-white/10 text-gray-400 rounded-full">
                    {mod.version}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{mod.name}</h3>
                <p className="text-gray-500 text-sm mb-4">{mod.description}</p>

                <div className="flex items-center justify-center gap-2 mb-6">
                  <span className="text-2xl font-bold text-white">{mod.stat}</span>
                  <span className="text-xs text-gray-500">{mod.statLabel}</span>
                </div>

                <button
                  onClick={() => setActiveDemo(mod)}
                  className="w-full btn-primary text-sm font-medium py-3"
                >
                  Открыть демо
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Процесс — светлая секция для контраста */}
      <section className="section-light py-32 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-black">Как мы работаем</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { num: '1', title: 'Аудит', desc: 'Смотрим ваш учёт и процессы, находим где теряются деньги. 3–5 дней, результат — карта потерь с оценкой в рублях.' },
              { num: '2', title: 'Пилот', desc: 'Запускаем один модуль на реальных данных. 2–4 недели: измеряем эффект до того, как вы платите за внедрение.' },
              { num: '3', title: 'Внедрение', desc: 'Подключаем нужные модули, обучаем команду, интегрируем с 1С и Excel. Полный запуск за 2–6 недель.' },
              { num: '4', title: 'Поддержка', desc: 'Сопровождаем: обновления, доработки под новые задачи, помощь команде. Система живёт и развивается вместе с бизнесом.' },
            ].map((step, idx) => (
              <div key={step.num} className="text-center scroll-reveal" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="w-12 h-12 bg-[#FF6B4A] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-black mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Пилот */}
      <section className="section-light py-24 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <div className="card-dark p-10 md:p-14 scroll-reveal">
            <div className="text-xs font-bold tracking-widest uppercase mb-4" style={{color: '#FF6B4A'}}>Ранний доступ</div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Станьте пилотным клиентом</h2>
            <p className="text-gray-400 mb-8 max-w-2xl leading-relaxed">
              Ищем 3 компании для пилотного внедрения. Условия: запускаем один модуль бесплатно на месяц,
              вместе доводим его под ваши процессы, вы получаете рабочую систему и персональные условия навсегда —
              мы получаем кейс с реальными цифрами. Мест мало, берём по одной компании из каждой ниши.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-10">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">1</div>
                <div className="text-xs text-gray-500 mt-1">модуль бесплатно</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">30</div>
                <div className="text-xs text-gray-500 mt-1">дней пилота</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">3</div>
                <div className="text-xs text-gray-500 mt-1">места осталось</div>
              </div>
            </div>
            <Link href="#contact" className="btn-primary inline-flex text-sm font-medium px-8 py-4">Занять место в пилоте</Link>
          </div>
        </div>
      </section>

      {/* CTA — тёмная */}
      <section className="section-dark py-32 px-6">
        <div className="container mx-auto max-w-md">
          <div className="text-center mb-8 scroll-reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Запросить демо</h2>
            <p className="text-gray-500">Покажем на ваших данных</p>
          </div>
          <div className="card-dark p-8 scroll-reveal delay-1">
            <EmailForm source="hub" title="" description="" buttonText="Отправить" />
          </div>
        </div>
      </section>

      {/* Модальное окно с демо */}
      {activeDemo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-sm" onClick={() => setActiveDemo(null)} />
          <div className="relative w-full max-w-6xl h-[90vh] bg-[#0a0a0a] rounded-2xl overflow-hidden border border-[#1a1a1a]">
            <div className="flex items-center justify-between p-4 border-b border-[#1a1a1a]">
              <div className="flex items-center gap-3">
                <div>
                  <h3 className="font-bold text-white">{activeDemo.name} — Демо</h3>
                  <span className="text-xs text-gray-500">Только просмотр • 3 минуты</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Link href="/#contact" className="bg-white text-black text-xs font-medium px-4 py-2 rounded-full hover:bg-gray-200 transition-colors">
                  Полный доступ
                </Link>
                <button onClick={() => setActiveDemo(null)} className="p-2 text-gray-400 hover:text-white">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="w-full h-full bg-[#0a0a0a]">
              <iframe src={activeDemo.demoUrl} className="w-full h-full border-0" title={`${activeDemo.name} Demo`} sandbox="allow-scripts allow-same-origin" />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
