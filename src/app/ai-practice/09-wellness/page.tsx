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
            Здоровье и продуктивность с ИИ — работаем на пике энергии
          </h1>
        </div>
      </section>

      <section className="section-light py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4"><h1 className="text-3xl font-bold text-black mb-6 mt-8">ЗДОРОВЬЕ И ПРОДУКТИВНОСТЬ</h1></p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Работаем на пике энергии, а не на кофеине</strong></p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">ЗАДАЧА</h2></p>
<p className="text-gray-700 mb-4">Руководитель отдела (50+ подчинённых) работал 12 часов в день, но чувствовал, что тонет в задачах. К вечеру — выгорание, утром — невозможность сфокусироваться.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕШЕНИЕ</h2></p>
<p className="text-gray-700 mb-4">ИИ-трекер анализировал календарь, задачи и самооценки энергии (3 раза в день).</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Что делает ИИ:</strong></p>
<ul className="list-disc pl-6 mb-4 space-y-2">
<li className="text-gray-700">Выявляет паттерн: пик когнитивных способностей — с 10:00 до 13:00</li>
<li className="text-gray-700">Перестраивает расписание: стратегические задачи — на утро, рутина — на вечер</li>
<li className="text-gray-700">Добавляет микроперерывы и правило «15 минут без экрана» после обеда</li>
</ul>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕЗУЛЬТАТ</h2></p>
<p className="text-gray-700 mb-4">| Метрика | До | После |</p>
<p className="text-gray-700 mb-4">|---------|----|----|</p>
<p className="text-gray-700 mb-4">| Рабочий день | 12 часов | 9 часов |</p>
<p className="text-gray-700 mb-4">| Закрытые стратегические задачи | 5/неделю | 7/неделю |</p>
<p className="text-gray-700 mb-4">| Субъективная энергия | 4/10 | 7/10 |</p>
<p className="text-gray-700 mb-4">За месяц руководитель стал завершать рабочий день к 19:00 вместо 21:00. Количество закрытых стратегических задач выросло на 40%.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">КАК ВНЕДРИТЬ У СЕБЯ</h2></p>
<p className="text-gray-700 mb-4">1. Отслеживать энергию 3 раза в день (1-10) в течение 2 недель</p>
<p className="text-gray-700 mb-4">2. Загрузить данные в ИИ с запросом на анализ паттернов</p>
<p className="text-gray-700 mb-4">3. Перестроить расписание под пики энергии</p>
<p className="text-gray-700 mb-4">4. Внедрить микроперерывы (5-15 минут каждые 90 минут)</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Нужна помощь с внедрением?</strong> [Обсудить проект →](#контакт)</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4">*Промпт для генерации картинки: "Energy management infographic, daily schedule optimization, productivity peaks, warm colors, modern design, 1200x630px"*</p>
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
