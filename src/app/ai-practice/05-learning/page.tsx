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
            Обучение с ИИ — тренировка на сложных клиентах без риска
          </h1>
        </div>
      </section>

      <section className="section-light py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4"><h1 className="text-3xl font-bold text-black mb-6 mt-8">ОБУЧЕНИЕ И РАЗВИТИЕ</h1></p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Тренировка на сложных клиентах без риска</strong></p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">ЗАДАЧА</h2></p>
<p className="text-gray-700 mb-4">Отдел продаж (12 человек) терял сделки из-за неотработанных возражений. Живые тренировки требовали участия руководителя и были нерегулярными.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕШЕНИЕ</h2></p>
<p className="text-gray-700 mb-4">Создали ИИ-симулятор: нейросеть играет роль клиента с разными профилями.</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Что делает ИИ:</strong></p>
<ul className="list-disc pl-6 mb-4 space-y-2">
<li className="text-gray-700">Играет роль клиента: скептик, торгаш, нерешительный, агрессивный</li>
<li className="text-gray-700">После диалога разбирает ошибки</li>
<li className="text-gray-700">Предлагает скрипты ответов</li>
<li className="text-gray-700">Формирует план тренировок под каждого менеджера</li>
</ul>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕЗУЛЬТАТ</h2></p>
<p className="text-gray-700 mb-4">| Метрика | До | После |</p>
<p className="text-gray-700 mb-4">|---------|----|----|</p>
<p className="text-gray-700 mb-4">| Конверсия звонок→встреча | 12% | 16% |</p>
<p className="text-gray-700 mb-4">| Текучка в отделе | 25%/год | 10%/год |</p>
<p className="text-gray-700 mb-4">| Время на тренировку | 2 часа/неделю | 15 мин/день |</p>
<p className="text-gray-700 mb-4">За 2 месяца конверсия из звонка в встречу выросла на 31%. Менеджеры отрабатывают возражения ежедневно без отрыва от работы.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">КАК ВНЕДРИТЬ У СЕБЯ</h2></p>
<p className="text-gray-700 mb-4">1. Собрать базу возражений и успешных скриптов</p>
<p className="text-gray-700 mb-4">2. Настроить GPT-4 с ролью "сложный клиент"</p>
<p className="text-gray-700 mb-4">3. Создать сценарии тренировок</p>
<p className="text-gray-700 mb-4">4. Внедрить регулярные микро-тренировки (15 минут в день)</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Нужна помощь с внедрением?</strong> [Обсудить проект →](#контакт)</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4">*Промпт для генерации картинки: "AI chatbot training interface, sales simulation, dialogue bubbles, modern UI, green and blue colors, 1200x630px"*</p>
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
