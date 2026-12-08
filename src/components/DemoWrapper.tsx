'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface DemoWrapperProps {
  children: React.ReactNode
  title: string
  demoUrl: string
}

export default function DemoWrapper({ children, title, demoUrl }: DemoWrapperProps) {
  const [timeLeft, setTimeLeft] = useState(180) // 3 минуты
  const [showWarning, setShowWarning] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 30 && prev > 0) {
          setShowWarning(true)
        }
        if (prev <= 0) {
          clearInterval(timer)
          // Перенаправляем на форму связи
          window.location.href = '/#contact'
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="relative w-full h-full">
      {/* Плашка демо-режима */}
      <div className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <span className="text-xl">🔒</span>
          <div>
            <div className="font-bold text-sm">Демо-режим</div>
            <div className="text-xs text-blue-100">Только просмотр — данные недоступны для редактирования</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Таймер */}
          <div className={`text-sm font-mono px-3 py-1 rounded ${timeLeft <= 30 ? 'bg-red-500 animate-pulse' : 'bg-white/20'}`}>
            ⏱️ {formatTime(timeLeft)}
          </div>

          <Link
            href="/#contact"
            className="bg-white text-blue-600 text-sm font-bold px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Полный доступ →
          </Link>
        </div>
      </div>

      {/* Предупреждение о времени */}
      {showWarning && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 bg-red-500 text-white px-6 py-3 rounded-lg shadow-xl animate-bounce">
          <div className="text-sm font-bold">⏰ Осталось {formatTime(timeLeft)}</div>
          <div className="text-xs">Запросите полный доступ, чтобы продолжить</div>
        </div>
      )}

      {/* Водяной знак */}
      <div className="absolute inset-0 pointer-events-none z-40 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-45deg] text-[120px] font-bold text-black/5 dark:text-white/5 select-none whitespace-nowrap">
          DEMO DEMO DEMO
        </div>
      </div>

      {/* Контент с блокировкой */}
      <div className="w-full h-full pt-16 pointer-events-auto">
        <div className="w-full h-full" style={{ pointerEvents: 'none' }}>
          {children}
        </div>
      </div>

      {/* Скрипт блокировки взаимодействий */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            document.addEventListener('DOMContentLoaded', function() {
              // Блокируем все интерактивные элементы
              const blockInteraction = (e) => {
                e.preventDefault()
                e.stopPropagation()
                return false
              }

              // Блокируем формы
              document.querySelectorAll('input, textarea, select').forEach(el => {
                el.readOnly = true
                el.disabled = true
                el.addEventListener('click', blockInteraction)
                el.addEventListener('keydown', blockInteraction)
              })

              // Блокируем кнопки
              document.querySelectorAll('button, [role="button"], a').forEach(el => {
                el.addEventListener('click', blockInteraction)
                el.style.pointerEvents = 'none'
                el.style.opacity = '0.6'
                el.style.cursor = 'not-allowed'
              })

              // Блокируем контекстное меню (правый клик)
              document.addEventListener('contextmenu', blockInteraction)

              // Блокируем выделение текста
              document.addEventListener('selectstart', blockInteraction)

              // Блокируем горячие клавиши
              document.addEventListener('keydown', function(e) {
                if ((e.ctrlKey || e.metaKey) && ['s', 'p', 'c', 'u'].includes(e.key)) {
                  e.preventDefault()
                  return false
                }
              })
            })
          `
        }}
      />
    </div>
  )
}
