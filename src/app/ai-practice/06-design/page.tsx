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
            Дизайн с ИИ — бренд-концепция за вечер
          </h1>
        </div>
      </section>

      <section className="section-light py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4"><h1 className="text-3xl font-bold text-black mb-6 mt-8">ДИЗАЙН И ВИЗУАЛ</h1></p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Бренд-концепция за вечер</strong></p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">ЗАДАЧА</h2></p>
<p className="text-gray-700 mb-4">Стартап готовился к питчу инвесторам через 3 дня. Нужны были: логотип, обложка презентации, 3 иллюстрации для слайдов. Фриланс-дизайнер оценил работу в 5 дней.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕШЕНИЕ</h2></p>
<p className="text-gray-700 mb-4">Использовали генеративные модели (Midjourney + DALL-E).</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Что делает ИИ:</strong></p>
<ul className="list-disc pl-6 mb-4 space-y-2">
<li className="text-gray-700">Генерирует 10 концепций логотипа и обложки</li>
<li className="text-gray-700">Создаёт иллюстрации в едином стиле по описанию продукта</li>
<li className="text-gray-700">Дизайнер дорабатывает выбранный вариант (4 часа вместо 5 дней)</li>
</ul>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕЗУЛЬТАТ</h2></p>
<p className="text-gray-700 mb-4">| Метрика | До | После |</p>
<p className="text-gray-700 mb-4">|---------|----|----|</p>
<p className="text-gray-700 mb-4">| Время на дизайн | 5 дней | 20 часов |</p>
<p className="text-gray-700 mb-4">| Затраты на дизайн | 80 000 ₽ | 20 000 ₽ |</p>
<p className="text-gray-700 mb-4">| Результат | — | Термшит от инвесторов |</p>
<p className="text-gray-700 mb-4">Полный визуальный комплект готов за 20 часов вместо 5 дней. Инвесторы отметили качество презентации.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">КАК ВНЕДРИТЬ У СЕБЯ</h2></p>
<p className="text-gray-700 mb-4">1. Определить стиль (минимализм, иллюстрация, 3D)</p>
<p className="text-gray-700 mb-4">2. Сгенерировать 10-20 вариантов в Midjourney/DALL-E</p>
<p className="text-gray-700 mb-4">3. Выбрать лучший, доработать в Figma</p>
<p className="text-gray-700 mb-4">4. Создать бренд-гайд на основе выбранного стиля</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Нужна помощь с внедрением?</strong> [Обсудить проект →](#контакт)</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4">*Промпт для генерации картинки: "Logo design concepts grid, AI-generated brand identity, colorful gradients, modern minimal style, 1200x630px"*</p>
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
