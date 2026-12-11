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
            Разработка с ИИ — legacy-код за 2 дня вместо недели
          </h1>
        </div>
      </section>

      <section className="section-light py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4"><h1 className="text-3xl font-bold text-black mb-6 mt-8">РАЗРАБОТКА И КОД</h1></p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Legacy-код за 2 дня вместо недели</strong></p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">ЗАДАЧА</h2></p>
<p className="text-gray-700 mb-4">Команда из 3 разработчиков получила в поддержку проект на устаревшем фреймворке (код 5-летней давности, документация отсутствует). Разбор занял бы неделю, дедлайн — 10 дней.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕШЕНИЕ</h2></p>
<p className="text-gray-700 mb-4">Использовали ИИ-ассистента для анализа кода.</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Что делает ИИ:</strong></p>
<ul className="list-disc pl-6 mb-4 space-y-2">
<li className="text-gray-700">Строит карту зависимостей</li>
<li className="text-gray-700">Объясняет архитектуру простым языком</li>
<li className="text-gray-700">Генерирует документацию по ключевым модулям</li>
<li className="text-gray-700">Предлагает план рефакторинга с приоритизацией рисков</li>
</ul>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">РЕЗУЛЬТАТ</h2></p>
<p className="text-gray-700 mb-4">| Метрика | До | После |</p>
<p className="text-gray-700 mb-4">|---------|----|----|</p>
<p className="text-gray-700 mb-4">| Время разбора проекта | 7 дней | 2 дня |</p>
<p className="text-gray-700 mb-4">| Багов после релиза | 15 | 5 |</p>
<p className="text-gray-700 mb-4">| Покрытие документацией | 0% | 80% |</p>
<p className="text-gray-700 mb-4">Команда успела не только разобраться, но и провести частичный рефакторинг критичных модулей. Новый функционал добавлен в срок.</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><h2 className="text-2xl font-bold text-black mb-4 mt-6">КАК ВНЕДРИТЬ У СЕБЯ</h2></p>
<p className="text-gray-700 mb-4">1. Подключить GitHub Copilot / Cursor / Codeium</p>
<p className="text-gray-700 mb-4">2. Загрузить код в ИИ с запросом на анализ архитектуры</p>
<p className="text-gray-700 mb-4">3. Использовать ИИ для генерации docstring и README</p>
<p className="text-gray-700 mb-4">4. Проводить code review с помощью ИИ</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4"><strong className="font-bold text-black">Нужна помощь с внедрением?</strong> [Обсудить проект →](#контакт)</p>
<p className="text-gray-700 mb-4">---</p>
<p className="text-gray-700 mb-4">*Промпт для генерации картинки: "Code analysis visualization, architecture diagram, AI explaining legacy code, dark theme, blue accents, 1200x630px"*</p>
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
