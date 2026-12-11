'use client'

interface CaseStudyProps {
  problem: string
  solution: string
  result: string
  tools: string[]
  beforeTime: string
  afterTime: string
  savings: string
}

export default function CaseStudy({ problem, solution, result, tools, beforeTime, afterTime, savings }: CaseStudyProps) {
  return (
    <div className="space-y-8">
      {/* Проблема */}
      <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-r-xl">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl">💼</span>
          <h3 className="text-lg font-bold text-red-800">Проблема</h3>
        </div>
        <p className="text-red-700">{problem}</p>
      </div>

      {/* Решение */}
      <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-r-xl">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl">🤖</span>
          <h3 className="text-lg font-bold text-blue-800">Решение</h3>
        </div>
        <p className="text-blue-700">{solution}</p>
      </div>

      {/* Результат — цифры */}
      <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-r-xl">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-2xl">📊</span>
          <h3 className="text-lg font-bold text-green-800">Результат</h3>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-white rounded-xl">
            <div className="text-2xl font-bold text-gray-400">До</div>
            <div className="text-xl font-bold text-red-500">{beforeTime}</div>
          </div>
          <div className="text-center p-4 bg-white rounded-xl">
            <div className="text-2xl font-bold text-gray-400">После</div>
            <div className="text-xl font-bold text-green-500">{afterTime}</div>
          </div>
          <div className="text-center p-4 bg-[#FF6B4A] rounded-xl">
            <div className="text-2xl font-bold text-white">Экономия</div>
            <div className="text-xl font-bold text-white">{savings}</div>
          </div>
        </div>

        <p className="text-green-700 mt-4">{result}</p>
      </div>

      {/* Инструменты */}
      <div className="bg-gray-50 border-l-4 border-gray-400 p-6 rounded-r-xl">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl">🛠️</span>
          <h3 className="text-lg font-bold text-gray-800">Инструменты</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {tools.map((tool, idx) => (
            <span key={idx} className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 border border-gray-200">
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Пример промпта */}
      <div className="bg-purple-50 border-l-4 border-purple-400 p-6 rounded-r-xl">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl">💬</span>
          <h3 className="text-lg font-bold text-purple-800">Пример промпта</h3>
        </div>
        <div className="bg-white p-4 rounded-lg font-mono text-sm text-gray-700">
          "Создай еженедельный отчёт по продажам. Используй данные из таблицы. Выдели ключевые метрики и аномалии."
        </div>
        <button className="mt-3 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-200 transition-colors">
          📋 Скопировать промпт
        </button>
      </div>
    </div>
  )
}
