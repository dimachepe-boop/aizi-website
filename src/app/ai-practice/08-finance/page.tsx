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
            Финансовое планирование с ИИ — найдено 15 000 ₽ в забытых подписках
          </h1>
        </div>
      </section>

      <section className="section-light py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4"><h1 className="text-3xl font-bold text-black mb-6 mt-8">ФИНАНСОВОЕ ПЛАНИРОВАНИЕ</h1></p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Найдено 15 000 ₽ в забытых подписках</strong></p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">ЗАДАЧА</h2></p>
<p className="text-gray-700 mb-4">Фрилансер с доходом 200 000 ₽/мес постоянно удивлялся, куда уходят деньги. В Excel вести учёт не хватало дисциплины.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕШЕНИЕ</h2></p>
<p className="text-gray-700 mb-4">Подключили ИИ-анализатор банковских выписок.</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Что делает ИИ:</strong></p>
<ul className="list-disc pl-6 mb-4 space-y-2">
<li className="text-gray-700">Автоматически категоризирует траты</li>
<li className="text-gray-700">Находит регулярные платежи (включая забытые подписки)</li>
<li className="text-gray-700">Анализирует сезонность доходов</li>
<li className="text-gray-700">Предлагает оптимизацию бюджета</li>
</ul>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕЗУЛЬТАТ</h2></p>
<p className="text-gray-700 mb-4">| Метрика | До | После |</p>
<p className="text-gray-700 mb-4">|---------|----|----|</p>
<p className="text-gray-700 mb-4">| Найдено утечек | — | 15 000 ₽/мес |</p>
<p className="text-gray-700 mb-4">| Подушка безопасности | 0 | 3 месяца |</p>
<p className="text-gray-700 mb-4">| Время на учёт | 2 часа/неделю | 0 |</p>
<p className="text-gray-700 mb-4">Сформирована подушка безопасности на 3 месяца за полгода. Фрилансер впервые за 2 года ушёл в отпуск без финансовой тревоги.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">КАК ВНЕДРИТЬ У СЕБЯ</h2></p>
<p className="text-gray-700 mb-4">1. Выгрузить выписки из банка (CSV/PDF)</p>
<p className="text-gray-700 mb-4">2. Загрузить в ИИ с запросом на категоризацию</p>
<p className="text-gray-700 mb-4">3. Настроить регулярный анализ (раз в месяц)</p>
<p className="text-gray-700 mb-4">4. Создать план накоплений на основе анализа</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Нужна помощь с внедрением?</strong> [Обсудить проект →](#контакт)</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4">*Промпт для генерации картинки: "Financial dashboard with expense categories, budget optimization, charts and graphs, green and blue colors, 1200x630px"*</p>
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
