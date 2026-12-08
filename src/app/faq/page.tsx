'use client'

import { useState } from 'react'
import Link from 'next/link'

const FAQ_ITEMS = [
  {
    q: 'Что такое Aizi Hub?',
    a: 'B2B-платформа с модулями для автоматизации: Cost Control, Profit, Rent, HR Hunter, VM, Priority.'
  },
  {
    q: 'Что такое Aizi Lab?',
    a: 'Практические курсы по работе с ИИ: промпт-инжиниринг, автоматизация, рабочие инструменты.'
  },
  {
    q: 'Сколько времени занимает внедрение?',
    a: 'Простые модули — 1-2 недели. Комплексное внедрение — от 1 до 3 месяцев.'
  },
  {
    q: 'Какие требования к инфраструктуре?',
    a: 'Сервер с 4 CPU, 8 GB RAM, 50 GB SSD. Windows, Linux или macOS.'
  },
  {
    q: 'Где хранятся данные?',
    a: 'На ваших серверах (on-premise) или в облаке РФ. Мы не имеем доступа к данным.'
  },
  {
    q: 'Есть ли бесплатный пробный период?',
    a: 'Да, демо-доступ на 14 дней с полным функционалом.'
  },
  {
    q: 'Работаете с малым бизнесом?',
    a: 'Да, от 5 человек. Есть упрощённые тарифы.'
  },
  {
    q: 'Какая поддержка?',
    a: 'Email, Telegram, выделенный менеджер на старших тарифах.'
  }
]

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())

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
    <div className="min-h-screen pt-24 pb-8">
      {/* Hero */}
      <section className="px-6 py-8">
        <div className="container mx-auto text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Частые вопросы
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Ответы на популярные вопросы о платформе
          </p>
        </div>
      </section>

      {/* Вопросы */}
      <section className="px-6 py-6">
        <div className="container mx-auto max-w-2xl">
          <div className="space-y-2">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openItems.has(idx)

              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden"
                >
                  <button
                    onClick={() => toggleItem(idx)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <span className="font-medium text-slate-900 dark:text-white text-sm pr-4">
                      {item.q}
                    </span>
                    <svg
                      className={`w-4 h-4 text-slate-400 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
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
      <section className="px-6 py-6">
        <div className="container mx-auto text-center">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-colors"
          >
            Задать вопрос
          </Link>
        </div>
      </section>
    </div>
  )
}
