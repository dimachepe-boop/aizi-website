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
            Контент-маркетинг с ИИ — 20 вариантов текста за час
          </h1>
        </div>
      </section>

      <section className="section-light py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4"><h1 className="text-3xl font-bold text-black mb-6 mt-8">КОНТЕНТ И МАРКЕТИНГ</h1></p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">20 вариантов текста за час</strong></p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">ЗАДАЧА</h2></p>
<p className="text-gray-700 mb-4">Интернет-магазин одежды вёл 4 соцсети. На контент уходило 20 часов в неделю — придумать тему, написать пост, адаптировать под формат, сделать описание товара.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕШЕНИЕ</h2></p>
<p className="text-gray-700 mb-4">Внедрили связку: ИИ генерирует 20 вариантов описаний и постов по бренд-гайду.</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Что делает ИИ:</strong></p>
<ul className="list-disc pl-6 mb-4 space-y-2">
<li className="text-gray-700">Генерирует посты и описания товаров</li>
<li className="text-gray-700">Адаптирует тональность: Instagram (эмодзи, короткие абзацы), VK (формальный), Telegram (разговорный)</li>
<li className="text-gray-700">Создаёт A/B-варианты заголовков для email-рассылок</li>
</ul>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕЗУЛЬТАТ</h2></p>
<p className="text-gray-700 mb-4">| Метрика | До | После |</p>
<p className="text-gray-700 mb-4">|---------|----|----|</p>
<p className="text-gray-700 mb-4">| Время на контент | 20 часов/неделю | 4 часа/неделю |</p>
<p className="text-gray-700 mb-4">| Open Rate рассылок | 18% | 22% |</p>
<p className="text-gray-700 mb-4">| Конверсия из соцсетей | 1.2% | 1.4% |</p>
<p className="text-gray-700 mb-4">Open Rate рассылок вырос на 23% за счёт тестирования заголовков, конверсия из соцсетей в покупку — на 15%.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">КАК ВНЕДРИТЬ У СЕБЯ</h2></p>
<p className="text-gray-700 mb-4">1. Составить бренд-гайд (тон, стиль, запретные слова)</p>
<p className="text-gray-700 mb-4">2. Подключить API GPT-4/Claude</p>
<p className="text-gray-700 mb-4">3. Создать шаблоны промптов под каждую площадку</p>
<p className="text-gray-700 mb-4">4. Настроить A/B-тестирование заголовков</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Нужна помощь с внедрением?</strong> [Обсудить проект →](#контакт)</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4">*Промпт для генерации картинки: "Content creation interface with AI generating social media posts, multiple variants, modern design, purple gradient, 1200x630px"*</p>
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
