'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function TopicPage() {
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
      <section className="section-dark py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <Link href="/ai-practice" className="text-[#FF6B4A] text-sm mb-4 inline-block hover:underline">
            ← Назад к темам
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tighter text-white mt-4">
            Аналитика данных с ИИ — от 3 дней к 5 минутам
          </h1>
        </div>
      </section>

      <section className="section-light py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4"><h1 className="text-3xl font-bold text-black mb-6 mt-8">АНАЛИТИКА ДАННЫХ</h1></p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">От 3 дней анализа к 5 минутам</strong></p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">ЗАДАЧА</h2></p>
<p className="text-gray-700 mb-4">Розничная сеть (14 магазинов) анализировала продажи вручную — сводка занимала 3 дня, к моменту готовности данные устаревали. Невозможно было оперативно реагировать на изменения спроса.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕШЕНИЕ</h2></p>
<p className="text-gray-700 mb-4">Подключили ИИ-модуль к кассовым данным и внешним факторам (погода, праздники, локальные события).</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Что делает ИИ:</strong></p>
<ul className="list-disc pl-6 mb-4 space-y-2">
<li className="text-gray-700">Автоматически строит прогнозы продаж по категориям и магазинам</li>
<li className="text-gray-700">Выявляет аномалии (внезапный спад/рост)</li>
<li className="text-gray-700">Предлагает корректировки заказов поставщикам</li>
</ul>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕЗУЛЬТАТ</h2></p>
<p className="text-gray-700 mb-4">| Метрика | До | После |</p>
<p className="text-gray-700 mb-4">|---------|----|----|</p>
<p className="text-gray-700 mb-4">| Время на анализ | 3 дня | 5 минут |</p>
<p className="text-gray-700 mb-4">| Точность прогноза | ~60% | 87% |</p>
<p className="text-gray-700 mb-4">| Выручка за сезон дождей | — | +8% |</p>
<p className="text-gray-700 mb-4">Выявили, что в дождь спрос на определённую категорию товаров растёт на 40% — скорректировали логистику, увеличили выручку на 8% за сезон.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">КАК ВНЕДРИТЬ У СЕБЯ</h2></p>
<p className="text-gray-700 mb-4">1. Собрать данные из касс, CRM, складов в единое хранилище</p>
<p className="text-gray-700 mb-4">2. Подключить ИИ-модуль прогнозирования (Python + scikit-learn/TensorFlow)</p>
<p className="text-gray-700 mb-4">3. Настроить алерты на аномалии</p>
<p className="text-gray-700 mb-4">4. Интегрировать с системой заказов поставщикам</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Нужна помощь с внедрением?</strong> [Обсудить проект →](#контакт)</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4">*Промпт для генерации картинки: "Dashboard with sales forecast and heatmap anomalies, data visualization, blue and orange colors, modern UI, 1200x630px"*</p>
          </div>

          <div className="mt-12 p-8 bg-[#fafafa] rounded-2xl border border-gray-200 text-center">
            <h3 className="text-2xl font-bold text-black mb-4">Хотите внедрить ИИ в свой бизнес?</h3>
            <p className="text-gray-600 mb-6">Оставьте заявку — расскажем как применить эти решения у вас.</p>
            <Link href="/#contact" className="inline-flex items-center btn-primary text-sm font-medium px-8 py-4">
              Связаться
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
