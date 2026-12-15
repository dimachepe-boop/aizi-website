'use client'

import { useEffect } from 'react'
import HeroBlobs from '@/components/HeroBlobs'
import Link from 'next/link'

const BOTS = [
  {
    slug: 'sales',
    titleWhite: 'Чат-боты для',
    titleOrange: 'ПРОДАЖ',
    name: 'Чат-боты для продаж',
    description: 'Автоматизация продаж в мессенджерах: квалификация лидов, ответы на вопросы, запись на встречи',
    platforms: ['Telegram', 'WhatsApp', 'VK', 'Сайт'],
    useCases: ['Квалификация лидов', 'Ответы на вопросы', 'Запись на встречи', 'Сегментация'],
    icon: '💬'
  },
  {
    slug: 'support',
    titleWhite: 'Боты',
    titleOrange: 'ПОДДЕРЖКИ',
    name: 'Боты поддержки',
    description: 'Круглосуточная поддержка клиентов: ответы на типовые вопросы, эскалация сложных случаев',
    platforms: ['Сайт', 'Telegram', 'Email', 'Телефон'],
    useCases: ['FAQ', 'Статус заказа', 'Возвраты', 'Эскалация'],
    icon: '🎧'
  },
  {
    slug: 'voice',
    titleWhite: 'Голосовые',
    titleOrange: 'БОТЫ',
    name: 'Голосовые боты',
    description: 'Исходящие и входящие звонки: обзвон базы, напоминания, опросы, запись на услуги',
    platforms: ['Телефон', 'Мессенджеры'],
    useCases: ['Обзвон базы', 'Напоминания', 'Опросы', 'Запись'],
    icon: '📞'
  },
  {
    slug: 'hr',
    titleWhite: 'Боты для',
    titleOrange: 'HR',
    name: 'Боты для HR',
    description: 'Автоматизация рекрутинга: первичный скрининг, собеседования, ответы кандидатам',
    platforms: ['Telegram', 'WhatsApp', 'Email'],
    useCases: ['Скрининг резюме', 'Собеседования', 'Онбординг', 'Опросы'],
    icon: '👥'
  },
  {
    slug: 'documents',
    titleWhite: 'Боты для',
    titleOrange: 'ДОКУМЕНТОВ',
    name: 'Боты для документов',
    description: 'Обработка заявок, договоров, счетов: извлечение данных, проверка, маршрутизация',
    platforms: ['Email', 'Сайт', 'API'],
    useCases: ['Заявки', 'Договоры', 'Счета', 'Акты'],
    icon: '📄'
  },
  {
    slug: 'analytics',
    titleWhite: 'Боты',
    titleOrange: 'АНАЛИТИКИ',
    name: 'Боты аналитики',
    description: 'Автоматическая генерация отчётов, дашбордов, уведомлений об аномалиях',
    platforms: ['Email', 'Telegram', 'Slack'],
    useCases: ['Отчёты', 'Дашборды', 'Аномалии', 'Прогнозы'],
    icon: '📊'
  }
]

export default function BotsPage() {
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
      {/* Hero */}
      <section className="section-dark py-32 px-6 relative overflow-hidden">
        <HeroBlobs />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-6 tracking-widest uppercase animate-fade-up">
              Каталог решений
            </p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6" aria-label="ИИ БОТЫ">
              {'ИИ БОТЫ'.split(' ').map((w, i) => (
                <span key={i} className="hero-letter" style={{ animationDelay: `${0.1 + i * 0.15}s` }}>
                  <span style={{color: "#FF6B4A"}}>{w}</span>{'\u00A0'}
                </span>
              ))}
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto animate-fade-up delay-2">
              Чат-боты и голосовые помощники для автоматизации коммуникаций с <span style={{color: "#FF6B4A"}}>клиентами и сотрудниками</span>
            </p>
          </div>
        </div>
      </section>

      {/* Каталог ботов */}
      <section className="section-light py-32 px-6 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BOTS.map((bot, idx) => (
              <Link
                key={idx}
                href={`/bots/${bot.slug}`}
                className="card-light group p-8 scroll-reveal bg-white hover:shadow-xl hover:border-ORANGE-500/40 transition-all block border border-transparent"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {/* Иконка и заголовок */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-ORANGE-500 rounded-2xl flex items-center justify-center text-3xl">
                    {bot.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black mb-1">{bot.titleWhite}<br /><span style={{color: "#FF6B4A"}}>{bot.titleOrange}</span></h3>
                  </div>
                </div>

                {/* Описание */}
                <p className="text-gray-600 mb-6">{bot.description}</p>

                {/* Платформы */}
                <div className="mb-4">
                  <div className="text-xs text-gray-400 uppercase tracking-wider mb-2">Платформы</div>
                  <div className="flex flex-wrap gap-2">
                    {bot.platforms.map((platform, pidx) => (
                      <span
                        key={pidx}
                        className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Use cases */}
                <div className="mb-6">
                  <div className="text-xs text-gray-400 uppercase tracking-wider mb-2">Задачи</div>
                  <div className="flex flex-wrap gap-2">
                    {bot.useCases.map((useCase, uidx) => (
                      <span
                        key={uidx}
                        className="px-3 py-1 bg-ORANGE-500/10 text-ORANGE-500 text-xs rounded-full"
                      >
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <span className="block w-full py-3 bg-ORANGE-500 text-white font-medium rounded-full group-hover:bg-ORANGE-600 transition-all text-center">
                  Подробнее
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark py-24 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Нужен ИИ-бот для вашего бизнеса?
        </h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
          Поможем выбрать готовое решение или разработаем бота под вашу задачу
        </p>
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 bg-ORANGE-500 text-white text-sm font-medium px-8 py-4 rounded-full hover:bg-ORANGE-600 transition-all"
        >
          Обсудить проект
        </Link>
      </section>
    </div>
  )
}
