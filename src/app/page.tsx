'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import EmailForm from '@/components/EmailForm'
import Decor from '@/components/Decor'
import CountUp from '@/components/CountUp'
import HeroBlobs from '@/components/HeroBlobs'
import HeroTitle from '@/components/HeroTitle'
import AuditButton from '@/components/AuditButton'

export default function Home() {
  const onTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -5
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 5
    el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg)`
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
      {/* Hero — тёмный */}
      <section className="section-dark min-h-screen flex items-center justify-center px-6 pt-28 pb-16 relative overflow-hidden">
        <Decor variant="white" />
        <HeroBlobs />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center">
            <HeroTitle segments={[{ text: 'AIzi' }]} className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-6" ariaLabel="AIzi" start={0.15} step={0.09} />
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-4xl mx-auto mb-8 animate-fade-up delay-1">
              Управляйте бизнесом на основе <span style={{color: "#FF6B4A"}}>данных</span>, а не предположений
            </h2>
            <div className="max-w-2xl mx-auto mb-6 space-y-3 text-left animate-fade-up delay-2">
              <p className="flex gap-3 text-lg text-gray-300">
                <span className="text-ORANGE-500 font-bold shrink-0">→</span>
                <span>Затраты, прибыль и аренда — в одном окне: видно, <span className="text-white">где бизнес теряет деньги каждый месяц</span></span>
              </p>
              <p className="flex gap-3 text-lg text-gray-300">
                <span className="text-ORANGE-500 font-bold shrink-0">→</span>
                <span>ИИ-агенты сами находят отклонения и готовят решения — <span className="text-white">вы управляете, а не собираете таблицы</span></span>
              </p>
              <p className="flex gap-3 text-lg text-gray-300">
                <span className="text-ORANGE-500 font-bold shrink-0">→</span>
                <span>Доступ за 1 день. <span className="text-white">Бесплатный демо-период</span> — условия определим в диалоге</span>
              </p>
            </div>
            <p className="text-sm text-gray-500 max-w-2xl mx-auto mb-10 animate-fade-up delay-2">
              Для розницы, e-commerce и компаний услуг — от 5 сотрудников.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-10 animate-fade-up delay-3">
              <Link href="/hub" className="btn-primary inline-flex items-center gap-2 text-sm font-medium px-8 py-4">
                AIzi Hub
              </Link>
              <Link href="/lab" className="btn-primary inline-flex items-center gap-2 text-sm font-medium px-8 py-4">
                AIzi Lab
              </Link>
              <Link href="/consulting" className="btn-primary inline-flex items-center gap-2 text-sm font-medium px-8 py-4">
                AIzi Consulting
              </Link>
            </div>
            <p className="text-base text-gray-500 max-w-2xl mx-auto mb-8 animate-fade-up delay-3">
              Хватит управлять на ощущениях. ИИ — не будущее, которое где-то там: это инструмент, которым вы начинаете пользоваться уже сегодня.
            </p>
            <div className="flex flex-wrap justify-center gap-4 animate-fade-up delay-4">
              <AuditButton />
              <Link href="/demos/cost.html" className="inline-flex items-center gap-2 border border-white/20 text-white text-sm font-medium px-8 py-4 rounded-full hover:bg-white/10 transition-all">
                Посмотреть демо
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* Бегущая лента */}
      <section className="bg-black border-y border-white/10 py-5 overflow-hidden">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-8 pr-8 whitespace-nowrap" aria-hidden={copy === 1}>
              {['Затраты', 'Прибыль', 'Аренда', 'Команда', 'Задачи', 'ИИ-аналитика', 'Автоматизация', 'Отчёты'].map((w, i) => (
                <span key={i} className="flex items-center gap-8 text-sm tracking-widest uppercase text-gray-600">
                  {w}
                  <span className="w-1.5 h-1.5 rounded-full bg-ORANGE-500 inline-block"></span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Статистика — светлая */}
      <section className="section-light py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-3 gap-8">
            <div className="text-center scroll-reveal">
              <CountUp end={35} suffix="%" className="text-5xl md:text-6xl font-bold text-black mb-3" />
              <div className="text-sm text-gray-500">Рост эффективности</div>
            </div>
            <div className="text-center scroll-reveal delay-1">
              <div className="text-5xl md:text-6xl font-bold text-black mb-3">24/7</div>
              <div className="text-sm text-gray-500">Поддержка</div>
            </div>
            <div className="text-center scroll-reveal delay-2">
              <CountUp end={1} duration={1.2} className="text-5xl md:text-6xl font-bold text-black mb-3" />
              <div className="text-sm text-gray-500">день до первого доступа</div>
            </div>
          </div>
        </div>
      </section>

      {/* Продукты — светлая */}
      <section className="section-light py-20 px-6 bg-[#fafafa]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-black">Продукты</h2>
            <p className="text-gray-500 text-lg">Два направления платформы</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Link href="/hub" className="card-light group p-10 md:p-14 scroll-reveal text-center bg-white">
              <h3 className="text-3xl font-bold text-black mb-4 group-hover:text-gray-600 transition-colors">AIzi Hub</h3>
              <p className="text-gray-500 text-lg mb-10 leading-relaxed">
                B2B-платформа для управления бизнесом. 
                6 модулей для автоматизации процессов.
              </p>
              <span className="inline-flex items-center justify-center gap-2 text-black text-sm font-medium group-hover:gap-4 transition-all">
                Подробнее
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
            <Link href="/lab" className="card-light group p-10 md:p-14 scroll-reveal delay-1 text-center bg-white">
              <h3 className="text-3xl font-bold text-black mb-4 group-hover:text-gray-600 transition-colors">AIzi Lab</h3>
              <p className="text-gray-500 text-lg mb-10 leading-relaxed">
                Практические курсы по работе с ИИ. 
                От основ до автоматизации процессов.
              </p>
              <span className="inline-flex items-center justify-center gap-2 text-black text-sm font-medium group-hover:gap-4 transition-all">
                Подробнее
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>


      {/* Внутри AIzi Hub — живое превью */}
      <section className="section-dark py-20 px-6 relative overflow-hidden">
        <HeroBlobs intensity={0.6} />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="scroll-reveal order-2 lg:order-1">
              <div
                className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl transition-transform duration-200 will-change-transform"
                onMouseMove={onTilt}
                onMouseLeave={offTilt}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/hub-preview.jpg" alt="Интерфейс AIzi Hub — Cost Control" className="w-full h-auto block" />
              </div>
            </div>
            <div className="scroll-reveal order-1 lg:order-2">
              <p className="text-sm text-gray-500 mb-4 tracking-widest uppercase">Внутри платформы</p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white">Не презентация.<br />Рабочий интерфейс</h2>
              <p className="text-gray-400 mb-8 leading-relaxed">Скриншот реального демо модуля Cost Control. Каждый экран — не макет, а действующий инструмент.</p>
              <ul className="space-y-4 mb-10">
                {[
                  'Контроль затрат в реальном времени — не раз в квартал',
                  'Алерты при перерасходе и выходе за бюджет',
                  'Облачный сервис: доступ по подписке из любого браузера',
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-gray-300 text-sm leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-ORANGE-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">+</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4">
                <Link href="/demos/cost.html" target="_blank" className="btn-primary inline-flex items-center gap-2 text-sm font-medium px-7 py-3.5">
                  Открыть демо
                </Link>
                <Link href="/hub" className="inline-flex items-center gap-2 text-sm font-medium px-7 py-3.5 rounded-full border border-white/20 text-white hover:border-ORANGE-500 hover:text-ORANGE-500 transition-all">
                  Все модули Hub
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Результаты в цифрах */}
      <section className="section-light py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-black">Результаты в цифрах</h2>
            <p className="text-gray-500">Что меняется после внедрения модулей Hub</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { niche: 'Ритейл · 4 точки', module: 'Rent Control', result: '−180 000 ₽/год', desc: 'Обнаружены переплаты по индексации аренды и пустующие метры' },
              { niche: 'Производство', module: 'Cost Control', result: '−30%', desc: 'Сокращение необоснованных операционных расходов за первый квартал' },
              { niche: 'Служба найма', module: 'HR Hunter', result: '−40%', desc: 'Времени рекрутера на первичный скрининг кандидатов' },
            ].map((c, idx) => (
              <div key={idx} className="card-light p-8 scroll-reveal" style={{ animationDelay: `${idx * 0.08}s` }}>
                <div className="text-xs text-gray-400 uppercase tracking-widest mb-3">{c.niche}</div>
                <div className="text-xs font-bold text-ORANGE-500 mb-4">{c.module}</div>
                <div className="text-4xl font-bold text-black mb-3">{c.result}</div>
                <p className="text-gray-600 text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-light py-20 px-6 bg-[#fafafa]">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-black">Частые вопросы</h2>
          </div>
          <div className="space-y-3">
            {[
              { q: 'Сколько стоит пилот?', a: 'Запуск одного модуля на бесплатном демо-периоде. Вместе доводим его под ваши процессы, вы получаете рабочую систему и персональные условия, мы — кейс с реальными цифрами. Длительность и объём определим в диалоге.' },
              { q: 'Нужно ли менять нашу 1С или Excel?', a: 'Нет. Hub подключается к вашему текущему учёту: данные забираем из Excel и 1С, результат показываем в единой панели. Менять привычные системы не придётся.' },
              { q: 'Как быстро вы запускаетесь?', a: 'Аудит — 3–5 дней, пилот — 2–4 недели, полное внедрение — 2–6 недель в зависимости от числа модулей и интеграций.' },
              { q: 'Как устроен доступ?', a: 'Hub — облачный сервис по подписке. Вы регистрируетесь, получаете личный кабинет и работаете из браузера с любого устройства. Доступы и подписку управляем мы — вам не нужен ни свой сервер, ни IT-специалист.' },
            ].map((f, idx) => (
              <details key={idx} className="card-light bg-white scroll-reveal group" style={{ animationDelay: `${idx * 0.06}s` }}>
                <summary className="flex items-center justify-between gap-4 p-6 cursor-pointer list-none font-bold text-black">
                  {f.q}
                  <span className="text-ORANGE-500 text-xl leading-none transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="px-6 pb-6 text-gray-600 text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ROI и Блог — светлая */}
      <section className="section-light py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-6">
            <Link href="/calculator" className="card-light group flex items-center justify-between p-8 scroll-reveal bg-white">
              <div className="text-center flex-1">
                <h3 className="text-black font-bold text-lg mb-1">Рассчитать ROI</h3>
                <p className="text-gray-500 text-sm">Экономия от автоматизации</p>
              </div>
              <svg className="w-6 h-6 text-gray-400 group-hover:text-black group-hover:translate-x-1 transition-all flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href="/blog" className="card-light group flex items-center justify-between p-8 scroll-reveal delay-1 bg-white">
              <div className="text-center flex-1">
                <h3 className="text-black font-bold text-lg mb-1">Блог</h3>
                <p className="text-gray-500 text-sm">Статьи о внедрении ИИ</p>
              </div>
              <svg className="w-6 h-6 text-gray-400 group-hover:text-black group-hover:translate-x-1 transition-all flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA — тёмный */}
      <section id="contact" className="section-dark py-24 px-6 relative overflow-hidden">
        <Decor variant="gray" position="bottom-left" />
        <div className="container mx-auto max-w-md relative z-10">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Первый шаг — 2 минуты</h2>
            <p className="text-gray-500 text-lg max-w-lg mx-auto">Каждая неделя без данных — деньги, которые не вернуть. Оставьте заявку: разберём вашу ситуацию и покажем, как закрыть главную дыру в экономике. Ответим в течение часа.</p>
          </div>
          <div className="card-dark p-10 scroll-reveal delay-1">
            <EmailForm source="general" title="" description="" buttonText="Отправить" />
          </div>
        </div>
      </section>
    </div>
  )
}
