'use client'

import { useEffect } from 'react'
import HeroBlobs from '@/components/HeroBlobs'
import Link from 'next/link'

const AGENTS = [
  {
    slug: 'deystvuy',
    name: 'Действуй!',
    company: 'Яндекс',
    description: 'Агент сам заполняет формы на сайтах, звонит по телефону и выстраивает цепочки действий',
    features: ['Заполнение форм', 'Телефонные звонки', 'Цепочки действий', 'Интеграция с Алисой'],
    category: 'Универсальный',
    status: 'Доступен'
  },
  {
    slug: 'gigaagent',
    name: 'ГигаАгент',
    company: 'Сбер',
    description: 'Корпоративный агент для автоматизации бизнес-процессов и работы с документами',
    features: ['Документооборот', 'Анализ данных', 'Отчётность', 'Корпоративная безопасность'],
    category: 'Корпоративный',
    status: 'Доступен'
  },
  {
    slug: 'albato',
    name: 'Альбато',
    company: 'Альбато',
    description: 'Платформа для создания ИИ-агентов без кода. Интеграции с 500+ сервисами',
    features: ['No-code конструктор', '500+ интеграций', 'Автоматизация процессов', 'Аналитика'],
    category: 'Конструктор',
    status: 'Доступен'
  },
  {
    slug: 'aimylogic',
    name: 'Aimylogic',
    company: 'Just AI',
    description: 'Платформа для создания голосовых агентов и чат-ботов с ИИ',
    features: ['Голосовые агенты', 'Чат-боты', 'Мультиканальность', 'Русский язык'],
    category: 'Конструктор',
    status: 'Доступен'
  },
  {
    slug: 'twin',
    name: 'TWIN',
    company: 'TWIN',
    description: 'ИИ-агент для автоматизации коммуникаций с клиентами в мессенджерах',
    features: ['Мессенджеры', 'Продажи', 'Поддержка', 'Аналитика диалогов'],
    category: 'Коммуникации',
    status: 'Доступен'
  },
  {
    slug: 'gigachat-business',
    name: 'GigaChat Business',
    company: 'Сбер',
    description: 'Корпоративное решение на базе GigaChat для автоматизации задач',
    features: ['Работа с документами', 'Генерация текстов', 'Анализ данных', 'On-premise'],
    category: 'Корпоративный',
    status: 'Доступен'
  }
]

export default function AgentsPage() {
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
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6" aria-label="ИИ АГЕНТЫ">
              {'ИИ АГЕНТЫ'.split(' ').map((w, i) => (
                <span key={i} className="hero-letter" style={{ animationDelay: `${0.1 + i * 0.15}s` }}>
                  <span style={{color: "#FF6B4A"}}>{w}</span>{'\u00A0'}
                </span>
              ))}
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto animate-fade-up delay-2">
              Автономные ИИ-системы, которые выполняют задачи: от заполнения форм до <span style={{color: "#FF6B4A"}}>сложных бизнес-процессов</span>
            </p>
          </div>
        </div>
      </section>

      {/* Каталог агентов */}
      <section className="section-light py-32 px-6 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AGENTS.map((agent, idx) => (
              <Link
                key={idx}
                href={`/agents/${agent.slug}`}
                className="card-light group p-8 scroll-reveal bg-white hover:shadow-xl hover:border-ORANGE-500/40 transition-all block border border-transparent"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {/* Заголовок */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-black mb-1">{agent.name}<br /><span style={{color: "#FF6B4A"}}>{agent.category.toUpperCase()}</span></h3>
                    <p className="text-gray-500 text-sm">{agent.company}</p>
                  </div>
                </div>

                {/* Описание */}
                <p className="text-gray-600 mb-6">{agent.description}</p>

                {/* Фичи */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {agent.features.map((feature, fidx) => (
                    <span
                      key={fidx}
                      className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Статус и CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="flex items-center gap-2 text-sm text-green-600">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    {agent.status}
                  </span>
                  <span className="inline-flex items-center gap-2 bg-ORANGE-500 text-white text-sm font-medium px-5 py-2.5 rounded-full group-hover:bg-ORANGE-600 transition-all">
                    Подробнее →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark py-24 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Нужен ИИ-агент для вашего бизнеса?
        </h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
          Поможем выбрать, настроить и внедрить готовое решение или разработаем под задачу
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
