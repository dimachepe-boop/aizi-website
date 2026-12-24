'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import HeroTitle from '@/components/HeroTitle'
import HeroBlobs from '@/components/HeroBlobs'

const FAQ_ITEMS = [
  { q: 'Что такое AIzi Hub?', a: 'B2B-платформа с готовыми модулями для управления бизнесом: Cost Control (контроль затрат), Profit (прибыльность), Rent (аренда). Доступ по подписке — регистрируетесь и работаете в облаке, ничего устанавливать не нужно.' },
  { q: 'Что такое AIzi Lab?', a: 'Практические курсы по работе с ИИ: промпт-инжиниринг, автоматизация, рабочие инструменты. Без воды — только то, что применяется в реальных задачах.' },
  { q: 'Как устроен доступ?', a: 'Это SaaS: вы регистрируетесь, мы выдаём доступ к платформе в течение одного дня. Все обновления — автоматически, без установки и настройки серверов.' },
  { q: 'Сколько времени занимает внедрение?', a: 'Первый модуль под ключ — 1–2 недели. Комплексное внедрение с интеграциями — от 1 до 3 месяцев.' },
  { q: 'Где хранятся данные?', a: 'В облаке на защищённых серверах платформы. Данные каждой компании изолированы, доступ защищён паролями с принудительной сменой при первом входе, соединение шифруется (HTTPS).' },
  { q: 'Есть ли бесплатный пробный период?', a: 'Да — бесплатный демо-период с полным функционалом. Длительность и объём определим индивидуально в диалоге. Демо-версии модулей доступны на сайте без регистрации.' },
  { q: 'Работаете с малым бизнесом?', a: 'Да, от 5 человек. Тариф подбирается под масштаб — от одного модуля до полного набора.' },
  { q: 'Какая поддержка?', a: 'Telegram, email, выделенный менеджер на старших тарифах. На пилоте — прямой контакт с командой разработки.' },
]

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())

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

  const toggleItem = (idx: number) => {
    const newOpen = new Set(openItems)
    if (newOpen.has(idx)) {
      newOpen.delete(idx)
    } else {
      newOpen.add(idx)
    }
    setOpenItems(newOpen)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-20">
      {/* Hero */}
      <section className="section-dark py-20 px-6 relative overflow-hidden">
        <HeroBlobs />
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <p className="text-sm text-gray-500 mb-6 tracking-widest uppercase animate-fade-in">FAQ</p>
          <HeroTitle segments={[{ text: 'Вопросы' }]} className="text-5xl md:text-7xl font-bold tracking-tighter mb-6" />
          <p className="text-lg text-gray-400 animate-fade-up delay-2">Ответы на популярные вопросы</p>
        </div>
      </section>

      {/* Список вопросов */}
      <section className="py-16 px-6 border-t border-[#1a1a1a]">
        <div className="container mx-auto max-w-3xl">
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openItems.has(idx)
              return (
                <div
                  key={idx}
                  className={`scroll-reveal rounded-2xl border transition-colors duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-white/[0.07] border-ORANGE-500/50'
                      : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06] hover:border-white/20'
                  }`}
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  <button
                    onClick={() => toggleItem(idx)}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left"
                  >
                    <span className={`font-semibold pr-4 transition-colors ${isOpen ? 'text-ORANGE-500' : 'text-white'}`}>
                      {item.q}
                    </span>
                    <svg
                      className={`w-5 h-5 flex-shrink-0 transition-all duration-300 ${isOpen ? 'rotate-180 text-ORANGE-500' : 'text-gray-500'}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/10 pt-4">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-[#1a1a1a] text-center">
        <div className="scroll-reveal">
          <h2 className="text-3xl font-bold mb-4">Не нашли ответ?</h2>
          <p className="text-gray-400 mb-8">Напишите нам — отвечаем быстро</p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 bg-ORANGE-500 text-white text-sm font-semibold px-8 py-4 rounded-full hover:bg-ORANGE-600 transition-all"
          >
            Задать вопрос
          </Link>
        </div>
      </section>
    </div>
  )
}
