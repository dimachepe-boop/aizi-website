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
            Автоматизация рутины с ИИ — кейс, результат, внедрение
          </h1>
        </div>
      </section>

      <section className="section-light py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4"><h1 className="text-3xl font-bold text-black mb-6 mt-8">АВТОМАТИЗАЦИЯ РУТИНЫ</h1></p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Освобождаем 15 часов в неделю</strong></p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">ЗАДАЧА</h2></p>
<p className="text-gray-700 mb-4">Операционный директор e-commerce проекта тратил 3 часа ежедневно на сводку почты из 5 ящиков, заполнение отчётов в Excel и согласование встреч между отделами.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕШЕНИЕ</h2></p>
<p className="text-gray-700 mb-4">Внедрили ИИ-ассистента на базе GPT-4 с доступом к корпоративной почте и календарю.</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Что делает ИИ:</strong></p>
<ul className="list-disc pl-6 mb-4 space-y-2">
<li className="text-gray-700">Формирует утренний дайджест писем (приоритет: срочное/важное/спам)</li>
<li className="text-gray-700">Автоматически заполняет шаблоны отчётов по данным из CRM</li>
<li className="text-gray-700">Предлагает слоты для встреч с учётом загруженности участников</li>
</ul>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕЗУЛЬТАТ</h2></p>
<p className="text-gray-700 mb-4">| Метрика | До | После |</p>
<p className="text-gray-700 mb-4">|---------|----|----|</p>
<p className="text-gray-700 mb-4">| Время на рутину | 15 часов/неделю | 2 часа/неделю |</p>
<p className="text-gray-700 mb-4">| Скорость обработки почты | 3 часа/день | 10 минут/день |</p>
<p className="text-gray-700 mb-4">| Издержки на логистику | — | -12% за квартал |</p>
<p className="text-gray-700 mb-4">Операционный директор переключился на оптимизацию складских процессов — за квартал снизились издержки на логистику на 12%.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">КАК ВНЕДРИТЬ У СЕБЯ</h2></p>
<p className="text-gray-700 mb-4">1. Подключить ИИ к корпоративной почте (API Gmail/Outlook)</p>
<p className="text-gray-700 mb-4">2. Создать шаблоны типовых отчётов</p>
<p className="text-gray-700 mb-4">3. Настроить правила приоритизации писем</p>
<p className="text-gray-700 mb-4">4. Запустить пилот на 2 недели</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Нужна помощь с внедрением?</strong> [Обсудить проект →](#контакт)</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4">*Промпт для генерации картинки: "Modern flat illustration of AI assistant organizing emails and calendar, blue and purple gradient, minimal style, no text, 1200x630px"*</p>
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
