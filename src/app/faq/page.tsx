'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import HeroTitle from '@/components/HeroTitle'
import HeroBlobs from '@/components/HeroBlobs'

const FAQ_ITEMS = [
  { q: 'Что такое AIzi Hub?', a: 'B2B-платформа с модулями для автоматизации: Cost Control, Profit, Rent, HR Hunter, VM, Priority.' },
  { q: 'Что такое AIzi Lab?', a: 'Практические курсы по работе с ИИ: промпт-инжиниринг, автоматизация, рабочие инструменты.' },
  { q: 'Сколько времени занимает внедрение?', a: 'Простые модули — 1-2 недели. Комплексное внедрение — от 1 до 3 месяцев.' },
  { q: 'Какие требования к инфраструктуре?', a: 'Сервер с 4 CPU, 8 GB RAM, 50 GB SSD. Windows, Linux или macOS.' },
  { q: 'Где хранятся данные?', a: 'На ваших серверах (on-premise) или в облаке РФ. Мы не имеем доступа к данным.' },
  { q: 'Есть ли бесплатный пробный период?', a: 'Да, демо-доступ на 14 дней с полным функционалом.' },
  { q: 'Работаете с малым бизнесом?', a: 'Да, от 5 человек. Есть упрощённые тарифы.' },
  { q: 'Какая поддержка?', a: 'Email, Telegram, выделенный менеджер на старших тарифах.' },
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
      <section className="section-dark py-32 px-6 relative overflow-hidden">
        <HeroBlobs />
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <p className="text-sm text-gray-500 mb-6 tracking-widest uppercase animate-fade-in">FAQ</p>
          <HeroTitle segments={[{ text: 'Вопросы' }]} className="text-5xl md:text-7xl font-bold tracking-tighter mb-6" />
          <p className="text-lg text-gray-400 animate-fade-up delay-2">Ответы на популярные вопросы</p>
        </div>
      </section>

      <section className="section-dark py-32 px-6 border-t border-[#1a1a1a]">
        <div className="container mx-auto max-w-3xl">
          <div className="space-y-4">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openItems.has(idx)
              return (
                <div key={idx} className="card overflow-hidden scroll-reveal" style={{ animationDelay: `${idx * 0.05}s` }}>
                  <button onClick={() => toggleItem(idx)} className="w-full flex items-center justify-between p-6 text-left hover:bg-[#151515] transition-colors">
                    <span className="font-medium text-white pr-4">{item.q}</span>
                    <svg className={`w-5 h-5 text-gray-500 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-gray-400 leading-relaxed">{item.a}</div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-dark py-24 px-6 border-t border-[#1a1a1a] text-center">
        <Link href="/#contact" className="inline-flex items-center gap-2 bg-white text-white text-sm font-medium px-8 py-4 rounded-full hover:bg-gray-200 transition-all scroll-reveal">
          Задать вопрос
        </Link>
      </section>
    </div>
  )
}
