'use client'

import { useState } from 'react'
import Link from 'next/link'

const FAQ_CATEGORIES = [
  {
    id: 'general',
    title: 'Общие вопросы',
    icon: '💡',
    questions: [
      {
        q: 'Что такое Aizi Hub?',
        a: 'Aizi Hub — это B2B-платформа с готовыми модулями для автоматизации бизнес-процессов: управление затратами, прибылью, арендой, HR-рекрутингом, визуальным мерчандайзингом и задачами. Платформа разворачивается локально (on-premise) или в облаке.'
      },
      {
        q: 'Что такое Aizi Lab?',
        a: 'Aizi Lab — это образовательное направление с практическими курсами по работе с искусственным интеллектом. Мы обучаем промпт-инжинирингу, автоматизации процессов и использованию ИИ-инструментов в работе.'
      },
      {
        q: 'Какая разница между Hub и Lab?',
        a: 'Aizi Hub — это готовое программное обеспечение для компаний. Aizi Lab — это обучение для специалистов, которые хотят научиться использовать ИИ в своей работе.'
      },
      {
        q: 'Работаете ли вы с малым бизнесом?',
        a: 'Да, мы работаем с компаниями от 5 человек. Для малого бизнеса у нас есть упрощённые тарифы и поэтапное внедрение.'
      }
    ]
  },
  {
    id: 'implementation',
    title: 'Внедрение и запуск',
    icon: '🚀',
    questions: [
      {
        q: 'Сколько времени занимает внедрение?',
        a: 'Простые модули (Cost Control, Rent) запускаются за 1-2 недели. Комплексное внедрение с кастомизацией — от 1 до 3 месяцев в зависимости от количества процессов и интеграций.'
      },
      {
        q: 'Какие требования к инфраструктуре?',
        a: 'Минимум: сервер с 4 CPU, 8 GB RAM, 50 GB SSD. Поддерживаем Windows Server, Linux (Ubuntu/Debian), macOS. Также возможно облачное развертывание.'
      },
      {
        q: 'Нужен ли программист для поддержки?',
        a: 'Нет, платформа полностью автономна. Мы предоставляем техподдержку и обновления. Вашим сотрудникам достаточно базовых навыков работы с компьютером.'
      },
      {
        q: 'Можно ли интегрировать с 1С или другими системами?',
        a: 'Да, поддерживаем интеграцию через API, CSV/Excel импорт-экспорт. Для 1С есть готовые коннекторы.'
      }
    ]
  },
  {
    id: 'pricing',
    title: 'Стоимость и оплата',
    icon: '💰',
    questions: [
      {
        q: 'Сколько стоит внедрение?',
        a: 'Стоимость зависит от количества модулей и масштаба компании. Базовый пакет (1-2 модуля) — от 150 000 ₽. Полная платформа — от 500 000 ₽. Точную смету делаем после бесплатного аудита.'
      },
      {
        q: 'Есть ли ежемесячная плата?',
        a: 'Да, техническая поддержка и обновления — от 10 000 ₽/мес в зависимости от тарифа. Также возможна разовая оплата без абонемента.'
      },
      {
        q: 'Есть ли бесплатный пробный период?',
        a: 'Да, предоставляем демо-доступ на 14 дней с полным функционалом. Также есть бесплатный аудит для оценки потенциала автоматизации.'
      },
      {
        q: 'Какие способы оплаты?',
        a: 'Безналичный расчёт для юридических лиц (с НДС и без), договор с поэтапной оплатой. Возможна оплата через ЭДО.'
      }
    ]
  },
  {
    id: 'security',
    title: 'Безопасность',
    icon: '🔒',
    questions: [
      {
        q: 'Где хранятся данные?',
        a: 'Данные хранятся на ваших серверах (on-premise) или в облаке на территории РФ. Мы не имеем доступа к вашим данным.'
      },
      {
        q: 'Соответствует ли платформа 152-ФЗ?',
        a: 'Да, платформа соответствует требованиям ФЗ-152 о персональных данных. Предоставляем документацию для Роскомнадзора.'
      },
      {
        q: 'Как защищены данные?',
        a: 'Шифрование AES-256, аутентификация PBKDF2-HMAC-SHA256 с 310 000 итераций, разграничение прав доступа, аудит действий пользователей.'
      },
      {
        q: 'Что будет с данными при расторжении договора?',
        a: 'Данные остаются у вас. Мы предоставляем полный бэкап в открытом формате (JSON/CSV) и помогаем с миграцией.'
      }
    ]
  }
]

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set())
  const [activeCategory, setActiveCategory] = useState('general')

  const toggleItem = (id: string) => {
    const newOpen = new Set(openItems)
    if (newOpen.has(id)) {
      newOpen.delete(id)
    } else {
      newOpen.add(id)
    }
    setOpenItems(newOpen)
  }

  const activeCat = FAQ_CATEGORIES.find(c => c.id === activeCategory)!

  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero */}
      <section className="px-6 py-12">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 text-center">
            Частые вопросы
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Ответы на популярные вопросы о платформе Aizi, внедрении и стоимости
          </p>
        </div>
      </section>

      {/* Категории */}
      <section className="px-6 py-6">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-300'
                }`}
              >
                <span>{cat.icon}</span>
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Вопросы */}
      <section className="px-6 py-6">
        <div className="container mx-auto max-w-3xl">
          <div className="space-y-4">
            {activeCat.questions.map((item, idx) => {
              const id = `${activeCategory}-${idx}`
              const isOpen = openItems.has(id)

              return (
                <div
                  key={id}
                  className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden"
                >
                  <button
                    onClick={() => toggleItem(id)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <span className="font-medium text-slate-900 dark:text-white pr-4">
                      {item.q}
                    </span>
                    <svg
                      className={`w-5 h-5 text-slate-400 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed">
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
      <section className="px-6 py-12">
        <div className="container mx-auto text-center">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-8 max-w-2xl mx-auto border border-blue-200 dark:border-blue-800">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 text-center">
              Не нашли ответ?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Задайте вопрос напрямую — ответим в течение часа в рабочее время
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-colors"
              >
                Задать вопрос
              </Link>
              <a
                href="https://t.me/AI_on_easy"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium px-6 py-3 rounded-lg border border-slate-300 dark:border-slate-600 hover:border-slate-400 transition-colors"
              >
                <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
                Написать в Telegram
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
