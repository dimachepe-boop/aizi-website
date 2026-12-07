import { HUB_PRODUCTS } from '@/lib/constants'
import ProductCard from '@/components/ProductCard'
import EmailForm from '@/components/EmailForm'

export default function Hub() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero Hub */}
      <section className="px-4 py-12">
        <div className="container mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Azi Hub
          </h1>
          <p className="text-xl text-slate-300 mb-2">
            Готовые ИИ-решения для бизнеса
          </p>
          <p className="text-slate-400 mb-8 max-w-2xl">
            7 инструментов для автоматизации ключевых процессов компании. 
            Внедрение под ключ, обучение команды, поддержка 24/7.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <div className="px-4 py-2 bg-blue-900/30 border border-blue-700 rounded-lg text-sm">
              ✓ AI Аудит процессов
            </div>
            <div className="px-4 py-2 bg-blue-900/30 border border-blue-700 rounded-lg text-sm">
              ✓ Внедрение под ключ
            </div>
            <div className="px-4 py-2 bg-blue-900/30 border border-blue-700 rounded-lg text-sm">
              ✓ Поддержка 24/7
            </div>
          </div>
        </div>
      </section>

      {/* Продукты */}
      <section className="px-4 py-12 bg-slate-900/30">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold mb-8">Наши продукты</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HUB_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Процесс работы */}
      <section className="px-4 py-12">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">Как мы работаем</h2>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center p-6 border border-slate-800 rounded-xl">
              <div className="text-3xl font-bold text-blue-400 mb-2">01</div>
              <h3 className="font-semibold mb-2">Аудит</h3>
              <p className="text-sm text-slate-400">Анализируем процессы и определяем точки роста</p>
            </div>

            <div className="text-center p-6 border border-slate-800 rounded-xl">
              <div className="text-3xl font-bold text-blue-400 mb-2">02</div>
              <h3 className="font-semibold mb-2">Пилот</h3>
              <p className="text-sm text-slate-400">Запускаем тестовое решение на одном процессе</p>
            </div>

            <div className="text-center p-6 border border-slate-800 rounded-xl">
              <div className="text-3xl font-bold text-blue-400 mb-2">03</div>
              <h3 className="font-semibold mb-2">Внедрение</h3>
              <p className="text-sm text-slate-400">Масштабируем на всю компанию, обучаем команду</p>
            </div>

            <div className="text-center p-6 border border-slate-800 rounded-xl">
              <div className="text-3xl font-bold text-blue-400 mb-2">04</div>
              <h3 className="font-semibold mb-2">Поддержка</h3>
              <p className="text-sm text-slate-400">Мониторинг, обновления, техподдержка</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-12">
        <div className="container mx-auto max-w-md">
          <div className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700">
            <EmailForm 
              source="hub"
              title="Запросить демо"
              description="Оставьте заявку — покажем продукты в действии и рассчитаем стоимость для вашей компании"
              buttonText="Запросить демо"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
