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
            Творчество и лайфстайл с ИИ — 5 сценариев для видео за вечер
          </h1>
        </div>
      </section>

      <section className="section-light py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4"><h1 className="text-3xl font-bold text-black mb-6 mt-8">ТВОРЧЕСТВО И ЛАЙФСТАЙЛ</h1></p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">5 сценариев для видео за вечер</strong></p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">ЗАДАЧА</h2></p>
<p className="text-gray-700 mb-4">YouTube-блогер (50 000 подписчиков) тратил 2 дня на придумывание и написание сценария для одного ролика. Выгорание, просадка по частоте публикаций.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕШЕНИЕ</h2></p>
<p className="text-gray-700 mb-4">ИИ-ассистент для контент-планирования.</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Что делает ИИ:</strong></p>
<ul className="list-disc pl-6 mb-4 space-y-2">
<li className="text-gray-700">Анализирует тренды в нише</li>
<li className="text-gray-700">Генерирует 10 концепций видео по запросу</li>
<li className="text-gray-700">Пишет черновик сценария с хуком, структурой и призывом к действию</li>
<li className="text-gray-700">Планирует съёмочный день (локации, реквизит, тайминги)</li>
</ul>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕЗУЛЬТАТ</h2></p>
<p className="text-gray-700 mb-4">| Метрика | До | После |</p>
<p className="text-gray-700 mb-4">|---------|----|----|</p>
<p className="text-gray-700 mb-4">| Время на сценарий | 2 дня | 3 часа |</p>
<p className="text-gray-700 mb-4">| Частота публикаций | 1/неделю | 3/неделю |</p>
<p className="text-gray-700 mb-4">| Просмотры | — | +60% за квартал |</p>
<p className="text-gray-700 mb-4">5 готовых сценариев за вечер вместо 2 дней на один. Просмотры выросли на 60% за квартал — ИИ предложил форматы, которые «зашли» алгоритмам.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">КАК ВНЕДРИТЬ У СЕБЯ</h2></p>
<p className="text-gray-700 mb-4">1. Проанализировать топ-10 видео в нише</p>
<p className="text-gray-700 mb-4">2. Загрузить данные в ИИ с запросом на генерацию концепций</p>
<p className="text-gray-700 mb-4">3. Создать шаблон сценария (хук, проблема, решение, CTA)</p>
<p className="text-gray-700 mb-4">4. Генерировать 5-10 вариантов за раз</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Нужна помощь с внедрением?</strong> [Обсудить проект →](#контакт)</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4">*Промпт для генерации картинки: "Content creation workspace, video script planning, AI assistant, creative tools, colorful and vibrant, 1200x630px"*</p>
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
