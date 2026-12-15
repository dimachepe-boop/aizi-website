'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import HeroTitle from '@/components/HeroTitle'
import HeroBlobs from '@/components/HeroBlobs'

const POSTS = [
  { id: '1', title: 'Как считать ROI от ИИ', excerpt: 'Оценка окупаемости ИИ-проектов', date: '15 янв', category: 'Бизнес', readTime: '8 мин' },
  { id: '2', title: 'Промпт-инжиниринг', excerpt: '10 техник для менеджеров', date: '10 янв', category: 'Обучение', readTime: '12 мин' },
  { id: '3', title: 'ИИ в HR', excerpt: 'Автоматизация поиска кандидатов', date: '5 янв', category: 'HR', readTime: '6 мин' },
  { id: '4', title: 'Локальный ИИ vs Облако', excerpt: 'Что выбрать в 2025', date: '28 дек', category: 'Технологии', readTime: '10 мин' },
  { id: '5', title: '5 кейсов ИИ в ритейле', excerpt: 'От прогноза до мерчандайзинга', date: '20 дек', category: 'Кейсы', readTime: '15 мин' },
  { id: '6', title: '5 мифов об ИИ', excerpt: 'Заблуждения в бизнесе', date: '15 дек', category: 'Мнение', readTime: '7 мин' },
]

export default function BlogPage() {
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
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-20">
      <section className="section-dark py-32 px-6 relative overflow-hidden">
        <HeroBlobs />
        <div className="container mx-auto max-w-6xl text-center relative z-10">
          <p className="text-sm text-gray-500 mb-6 tracking-widest uppercase animate-fade-in">Блог</p>
          <HeroTitle segments={[{ text: 'Статьи' }]} className="text-5xl md:text-7xl font-bold tracking-tighter mb-6" />
          <p className="text-lg text-gray-400 max-w-2xl mx-auto animate-fade-up delay-2">Практические материалы о внедрении ИИ</p>
        </div>
      </section>

      <section className="section-light py-32 px-6 border-t border-[#e5e5e5] bg-[#fafafa]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {POSTS.map((post, idx) => (
              <article key={post.id} className="card-light group p-8 scroll-reveal cursor-pointer bg-white" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full">{post.category}</span>
                  <span className="text-xs text-gray-400">{post.readTime}</span>
                </div>
                <h2 className="text-xl font-bold text-black mb-3 group-hover:text-gray-600 transition-colors">{post.title}</h2>
                <p className="text-gray-500 text-sm mb-6">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{post.date}</span>
                  <span className="text-black text-sm font-medium group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-dark py-24 px-6 border-t border-[#1a1a1a] text-center">
        <Link href="/#contact" className="inline-flex items-center gap-2 bg-white text-white text-sm font-medium px-8 py-4 rounded-full hover:bg-gray-200 transition-all scroll-reveal">
          Подписаться на рассылку
        </Link>
      </section>
    </div>
  )
}
