import Link from 'next/link'
import Image from 'next/image'
import EmailForm from '@/components/EmailForm'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero секция */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Image 
              src="/logo.png" 
              alt="Aizi Logo" 
              width={120} 
              height={120}
              className="rounded-3xl"
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            Aizi
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-4 max-w-3xl mx-auto text-balance">
            Платформа искусственного интеллекта для бизнеса и профессионалов
          </p>
          <p className="text-slate-400 mb-12 max-w-2xl mx-auto">
            Готовые ИИ-решения для компаний и практическое обучение для специалистов
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Link 
              href="/hub" 
              className="group p-8 rounded-2xl bg-slate-800/50 border border-slate-700 card-hover hover:border-blue-500/50"
            >
              <div className="text-4xl mb-4">🏢</div>
              <h2 className="text-3xl font-bold mb-4 group-hover:text-blue-400 transition-colors">
                Aizi Hub
              </h2>
              <p className="text-slate-400 mb-6">
                Готовая B2B-платформа: Cost Control, Profit, Rent, HR Hunter, VM и Priority. 
                Локальное развертывание, Excel-интеграция.
              </p>
              <span className="text-blue-400 font-medium">Для компаний →</span>
            </Link>

            <Link 
              href="/lab" 
              className="group p-8 rounded-2xl bg-slate-800/50 border border-slate-700 card-hover hover:border-purple-500/50"
            >
              <div className="text-4xl mb-4">🎓</div>
              <h2 className="text-3xl font-bold mb-4 group-hover:text-purple-400 transition-colors">
                Aizi Lab
              </h2>
              <p className="text-slate-400 mb-6">
                Практические курсы по работе с ИИ. 
                От основ до автоматизации сложных процессов.
              </p>
              <span className="text-purple-400 font-medium">Для специалистов →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <section className="py-20 px-4 bg-slate-900/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Почему Aizi?</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-2">Быстрый старт</h3>
              <p className="text-slate-400">Готовые решения без долгой разработки. Запуск за дни, не месяцы.</p>
            </div>

            <div className="text-center p-6">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold mb-2">Практический подход</h3>
              <p className="text-slate-400">Реальные кейсы и инструменты, которые работают с первого дня.</p>
            </div>

            <div className="text-center p-6">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-semibold mb-2">Поддержка</h3>
              <p className="text-slate-400">Помогаем на каждом этапе: от выбора решения до полного внедрения.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Форма связи */}
      <section id="contact" className="py-20 px-4">
        <div className="container mx-auto max-w-md">
          <div className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700">
            <EmailForm 
              source="general"
              title="Следите за запуском"
              description="Оставьте email — сообщим о запуске продуктов и новых курсах"
              buttonText="Подписаться"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
