'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'

export default function TopicPage() {
  const [activeStep, setActiveStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const heroRef = useRef(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 88) {
          clearInterval(timer)
          return 88
        }
        return prev + 1
      })
    }, 30)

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

    return () => {
      clearInterval(timer)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <section ref={heroRef} className="relative min-h-screen flex items-center py-24 px-6">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 border border-white/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 border border-orange-500/20 rounded-full animate-pulse delay-700"></div>
        </div>

        <div className="container mx-auto max-w-7xl relative z-10">
          <Link href="/ai-practice" className="inline-flex items-center gap-2 text-gray-500 hover:text-white mb-12 transition-colors group">
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="uppercase tracking-widest text-sm">Назад к темам</span>
          </Link>

          <div className="flex items-end gap-8 mb-16">
            <div className="text-9xl font-bold text-white/5 leading-none select-none">03</div>
            <div className="pb-4">
              <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center text-4xl mb-6 rotate-3 hover:rotate-0 transition-transform">
                ✍️
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">
                Контент<br />
                <span style={{color: "#FF6B4A"}}>И МАРКЕТИНГ</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-xl">
                20 вариантов текста за час
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-white/10 to-transparent rounded-3xl blur opacity-25 group-hover:opacity-50 transition-opacity"></div>
              <div className="relative bg-gray-900 border border-white/10 rounded-3xl p-8 hover:border-white/30 transition-colors">
                <div className="text-6xl font-bold text-white mb-2">8 часов</div>
                <div className="text-gray-500 uppercase tracking-widest text-sm">Было</div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/20 to-transparent rounded-3xl blur opacity-25 group-hover:opacity-50 transition-opacity"></div>
              <div className="relative bg-gray-900 border border-orange-500/30 rounded-3xl p-8 hover:border-orange-500 transition-colors">
                <div className="text-6xl font-bold text-orange-500 mb-2">1 час</div>
                <div className="text-gray-500 uppercase tracking-widest text-sm">Стало с ИИ</div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-orange-500/50 rounded-3xl blur opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <div className="relative bg-orange-500 rounded-3xl p-8">
                <div className="text-6xl font-bold text-white mb-2">{progress}%</div>
                <div className="text-white/80 uppercase tracking-widest text-sm">Экономия</div>
                <div className="mt-4 flex items-center gap-2">
                  <div className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full transition-all duration-100" style={{width: progress + '%'}}></div>
                  </div>
                  <span className="text-white font-bold">{progress}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 px-6 bg-gray-950">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="scroll-reveal">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full mb-6">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                <span className="text-sm text-gray-400 uppercase tracking-widest">Проблема</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Копирайтеры не успевают
              </h2>
              <p className="text-xl text-gray-400 mb-8">
                8 часов на один текст. Нужно много вариантов для тестов, а времени нет.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-gray-400 w-32">Исследование</span>
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500/70 rounded-full" style={{width: '100%'}}></div>
                  </div>
                  <span className="text-red-400 font-mono w-16 text-right">2 часа</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-gray-400 w-32">Заголовки</span>
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500/60 rounded-full" style={{width: '80%'}}></div>
                  </div>
                  <span className="text-red-400 font-mono w-16 text-right">2 часа</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-gray-400 w-32">Текст</span>
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500/80 rounded-full" style={{width: '90%'}}></div>
                  </div>
                  <span className="text-red-400 font-mono w-16 text-right">3 часа</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-gray-400 w-32">Правки</span>
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500/40 rounded-full" style={{width: '40%'}}></div>
                  </div>
                  <span className="text-red-400 font-mono w-16 text-right">1 час</span>
                </div>
              </div>
            </div>

            <div className="scroll-reveal delay-200">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 rounded-full mb-6">
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
                <span className="text-sm text-orange-500 uppercase tracking-widest">Решение</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                ИИ генерирует тексты
              </h2>
              <p className="text-xl text-gray-400 mb-8">
                20 вариантов заголовков, постов, email-рассылок за час. A/B тестирование.
              </p>

              <div className="bg-gray-900 border border-white/10 rounded-3xl p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-2xl">
                    🤖
                  </div>
                  <div>
                    <div className="font-bold">AI-агент активен</div>
                    <div className="text-sm text-gray-500">Работает 24/7</div>
                  </div>
                  <div className="ml-auto flex gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse delay-100"></span>
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse delay-200"></span>
                  </div>
                </div>

                <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center bg-green-500/20 text-green-500">
                        ✓
                      </div>
                      <span className="flex-1 text-gray-300">20 заголовков готовы</span>
                      <span className="text-gray-500 font-mono text-sm">5 мин</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center bg-green-500/20 text-green-500">
                        ✓
                      </div>
                      <span className="flex-1 text-gray-300">Пост для соцсетей</span>
                      <span className="text-gray-500 font-mono text-sm">3 мин</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center bg-green-500/20 text-green-500">
                        ✓
                      </div>
                      <span className="flex-1 text-gray-300">Email-рассылка</span>
                      <span className="text-gray-500 font-mono text-sm">7 мин</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center bg-orange-500/20 text-orange-500">
                        ⟳
                      </div>
                      <span className="flex-1 text-gray-300">Лендинг</span>
                      <span className="text-gray-500 font-mono text-sm">15 мин</span>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-black overflow-hidden">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
            Внедрение за <span style={{color: "#FF6B4A"}}>2 недели</span>
          </h2>

          <div className="relative">
            <div className="absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

            <div className="grid md:grid-cols-4 gap-8">
                <div 
                  className="relative scroll-reveal group cursor-pointer"
                  style={{ animationDelay: 1 * 0.15 + 's' }}
                  onMouseEnter={() => setActiveStep(0)}
                >
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full transition-all bg-white/20"></div>

                  <div className="pt-20 text-center transition-all">
                    <div className="text-6xl mb-4 opacity-50 font-bold">01</div>
                    <div className="text-4xl mb-4">📝</div>
                    <h3 className="text-xl font-bold mb-2">Собрать ТЗ</h3>
                    <p className="text-gray-500 text-sm mb-2">Цели и аудитория</p>
                    <span className="inline-block px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400">
                      1 день
                    </span>
                  </div>
                </div>
                <div 
                  className="relative scroll-reveal group cursor-pointer"
                  style={{ animationDelay: 2 * 0.15 + 's' }}
                  onMouseEnter={() => setActiveStep(1)}
                >
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full transition-all bg-white/20"></div>

                  <div className="pt-20 text-center transition-all">
                    <div className="text-6xl mb-4 opacity-50 font-bold">02</div>
                    <div className="text-4xl mb-4">🎨</div>
                    <h3 className="text-xl font-bold mb-2">Создать шаблоны</h3>
                    <p className="text-gray-500 text-sm mb-2">Фирменный стиль</p>
                    <span className="inline-block px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400">
                      2 дня
                    </span>
                  </div>
                </div>
                <div 
                  className="relative scroll-reveal group cursor-pointer"
                  style={{ animationDelay: 3 * 0.15 + 's' }}
                  onMouseEnter={() => setActiveStep(2)}
                >
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full transition-all bg-white/20"></div>

                  <div className="pt-20 text-center transition-all">
                    <div className="text-6xl mb-4 opacity-50 font-bold">03</div>
                    <div className="text-4xl mb-4">⚡</div>
                    <h3 className="text-xl font-bold mb-2">Настроить генерацию</h3>
                    <p className="text-gray-500 text-sm mb-2">Промпты и примеры</p>
                    <span className="inline-block px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400">
                      1 день
                    </span>
                  </div>
                </div>
                <div 
                  className="relative scroll-reveal group cursor-pointer"
                  style={{ animationDelay: 4 * 0.15 + 's' }}
                  onMouseEnter={() => setActiveStep(3)}
                >
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full transition-all bg-white/20"></div>

                  <div className="pt-20 text-center transition-all">
                    <div className="text-6xl mb-4 opacity-50 font-bold">04</div>
                    <div className="text-4xl mb-4">🚀</div>
                    <h3 className="text-xl font-bold mb-2">Запустить контент</h3>
                    <p className="text-gray-500 text-sm mb-2">Автопубликация</p>
                    <span className="inline-block px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400">
                      1 день
                    </span>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gray-950">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Инструменты
          </h2>

          <div className="grid md:grid-cols-4 gap-4">
              <div className="group relative bg-gray-900 border border-white/10 rounded-2xl p-6 hover:border-orange-500/50 transition-all hover:-translate-y-1 scroll-reveal">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🤖</div>
                <h3 className="font-bold text-lg mb-1">ChatGPT</h3>
                <p className="text-gray-500 text-sm">Генерация текстов</p>
                <div className="absolute top-4 right-4 w-2 h-2 bg-white/20 rounded-full group-hover:bg-orange-500 transition-colors"></div>
              </div>
              <div className="group relative bg-gray-900 border border-white/10 rounded-2xl p-6 hover:border-orange-500/50 transition-all hover:-translate-y-1 scroll-reveal">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🧠</div>
                <h3 className="font-bold text-lg mb-1">Claude</h3>
                <p className="text-gray-500 text-sm">Длинные тексты</p>
                <div className="absolute top-4 right-4 w-2 h-2 bg-white/20 rounded-full group-hover:bg-orange-500 transition-colors"></div>
              </div>
              <div className="group relative bg-gray-900 border border-white/10 rounded-2xl p-6 hover:border-orange-500/50 transition-all hover:-translate-y-1 scroll-reveal">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🎨</div>
                <h3 className="font-bold text-lg mb-1">Midjourney</h3>
                <p className="text-gray-500 text-sm">Изображения</p>
                <div className="absolute top-4 right-4 w-2 h-2 bg-white/20 rounded-full group-hover:bg-orange-500 transition-colors"></div>
              </div>
              <div className="group relative bg-gray-900 border border-white/10 rounded-2xl p-6 hover:border-orange-500/50 transition-all hover:-translate-y-1 scroll-reveal">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">✍️</div>
                <h3 className="font-bold text-lg mb-1">Copy.ai</h3>
                <p className="text-gray-500 text-sm">Маркетинг</p>
                <div className="absolute top-4 right-4 w-2 h-2 bg-white/20 rounded-full group-hover:bg-orange-500 transition-colors"></div>
              </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-black">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-gray-900 border border-white/10 rounded-3xl overflow-hidden">
            <div className="flex items-center gap-2 px-6 py-4 border-b border-white/10">
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <span className="ml-4 text-gray-500 text-sm font-mono">prompt.txt</span>
            </div>

            <div className="p-8">
              <div className="font-mono text-lg text-gray-300 mb-6">
                <span style={{color: "#FF6B4A"}}>$</span> Создай 10 вариантов заголовков для поста о запуске...
              </div>
              <div className="bg-black rounded-xl p-6 font-mono text-sm text-gray-400 border border-white/5">
                "Создай 10 вариантов заголовков для поста о запуске нового продукта. Целевая аудитория — маркетологи B2B. Тон — экспертный, без воды."
              </div>
              <button className="mt-6 px-6 py-3 bg-orange-500 text-white rounded-xl font-medium hover:bg-orange-600 transition-all flex items-center gap-2 group">
                <span className="group-hover:scale-110 transition-transform">📋</span>
                Скопировать промпт
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 bg-gray-950 relative overflow-hidden">
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Готовы внедрить?<br />
            <span style={{color: "#FF6B4A"}}>Начните сегодня</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Расскажем как применить эти решения в вашем бизнесе
          </p>
          <Link 
            href="/#contact" 
            className="inline-flex items-center gap-3 bg-orange-500 text-white text-lg font-bold px-12 py-6 rounded-full hover:bg-orange-600 hover:scale-105 transition-all shadow-orange-500/30"
          >
            Обсудить проект
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  )
}
