import Link from 'next/link'
import EmailForm from '@/components/EmailForm'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero — стиль VANTA: крупный заголовок, минимализм */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-16">
        <div className="container mx-auto text-center max-w-5xl">
          {/* Главный заголовок — очень крупный */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 animate-fade-in">
            <span className="text-white">ИИ для</span>
            <br />
            <span className="gradient-text">бизнеса</span>
          </h1>

          {/* Подзаголовок */}
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 animate-fade-in delay-200">
            Aizi Hub — готовые B2B-решения для автоматизации процессов.
            <br className="hidden md:block" />
            Aizi Lab — практическое обучение работе с искусственным интеллектом.
          </p>

          {/* Кнопки — минималистичные */}
          <div className="flex flex-wrap justify-center gap-4 animate-fade-in delay-300">
            <Link 
              href="/hub"
              className="group inline-flex items-center gap-3 bg-white text-black text-sm font-medium px-8 py-4 rounded-full hover:bg-gray-200 transition-all duration-300"
            >
              Aizi Hub
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>

            <Link 
              href="/lab"
              className="group inline-flex items-center gap-3 border border-white/20 text-white text-sm font-medium px-8 py-4 rounded-full hover:bg-white/10 transition-all duration-300"
            >
              Aizi Lab
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Статистика — минималистичная */}
      <section className="py-24 px-6 border-t border-white/10">
        <div className="container mx-auto">
          <div className="grid grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center animate-slide-up">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">35%</div>
              <div className="text-sm text-gray-500">Рост эффективности</div>
            </div>
            <div className="text-center animate-slide-up delay-100">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">24/7</div>
              <div className="text-sm text-gray-500">Поддержка</div>
            </div>
            <div className="text-center animate-slide-up delay-200">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">100%</div>
              <div className="text-sm text-gray-500">Локально</div>
            </div>
          </div>
        </div>
      </section>

      {/* Продукты — минималистичные карточки */}
      <section className="py-24 px-6 border-t border-white/10">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 animate-fade-in">
            Продукты
          </h2>
          <p className="text-gray-400 text-center mb-16 animate-fade-in delay-100">
            Два направления платформы
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Aizi Hub */}
            <Link 
              href="/hub" 
              className="group p-8 md:p-12 bg-[#111] rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-500 hover-lift animate-slide-up"
            >
              <div className="text-4xl mb-6">🏢</div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                Aizi Hub
              </h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                B2B-платформа для управления бизнесом. 
                6 модулей для автоматизации процессов: 
                от контроля затрат до HR-рекрутинга.
              </p>
              <span className="inline-flex items-center gap-2 text-white text-sm font-medium group-hover:gap-4 transition-all">
                Подробнее
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>

            {/* Aizi Lab */}
            <Link 
              href="/lab" 
              className="group p-8 md:p-12 bg-[#111] rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-500 hover-lift animate-slide-up delay-100"
            >
              <div className="text-4xl mb-6">🎓</div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors">
                Aizi Lab
              </h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Практические курсы по работе с ИИ. 
                От основ промпт-инжиниринга до автоматизации 
                сложных бизнес-процессов.
              </p>
              <span className="inline-flex items-center gap-2 text-white text-sm font-medium group-hover:gap-4 transition-all">
                Подробнее
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ROI и Блог — минималистичные ссылки */}
      <section className="py-24 px-6 border-t border-white/10">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-6">
            <Link 
              href="/calculator"
              className="group flex items-center justify-between p-6 bg-[#111] rounded-xl border border-white/10 hover:border-white/30 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl">🧮</span>
                <div>
                  <h3 className="text-white font-medium">Рассчитать ROI</h3>
                  <p className="text-gray-500 text-sm">Сколько сэкономит автоматизация</p>
                </div>
              </div>
              <svg className="w-5 h-5 text-gray-500 group-hover:text-white group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            <Link 
              href="/blog"
              className="group flex items-center justify-between p-6 bg-[#111] rounded-xl border border-white/10 hover:border-white/30 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl">📚</span>
                <div>
                  <h3 className="text-white font-medium">Блог</h3>
                  <p className="text-gray-500 text-sm">Статьи о внедрении ИИ</p>
                </div>
              </div>
              <svg className="w-5 h-5 text-gray-500 group-hover:text-white group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Форма связи — минималистичная */}
      <section id="contact" className="py-24 px-6 border-t border-white/10">
        <div className="container mx-auto max-w-md text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Связаться
          </h2>
          <p className="text-gray-400 mb-8">
            Ответим в течение часа в рабочее время
          </p>

          <div className="p-8 bg-[#111] rounded-2xl border border-white/10">
            <EmailForm 
              source="general"
              title=""
              description=""
              buttonText="Отправить"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
