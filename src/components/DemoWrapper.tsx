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
      <div className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2.5 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-2">
          <span className="text-lg">🔒</span>
          <div>
            <div className="font-bold text-xs">Демо-режим — только просмотр</div>
            <div className="text-[10px] text-blue-200">Доступны: навигация и фильтры. Редактирование заблокировано.</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className={`text-xs font-mono px-2 py-1 rounded ${timeLeft <= 30 ? 'bg-red-500 animate-pulse' : 'bg-white/20'}`}>
            ⏱️ {formatTime(timeLeft)}
          </div>

          <Link
            href="/#contact"
            className="bg-white text-blue-600 text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Полный доступ →
          </Link>
        </div>
      </div>

      {/* Предупреждение */}
      {showWarning && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 bg-red-500 text-white px-4 py-2 rounded-lg shadow-xl animate-bounce text-center">
          <div className="text-xs font-bold">⏰ Осталось {formatTime(timeLeft)}</div>
        </div>
      )}

      {/* Водяной знак */}
      <div className="absolute inset-0 pointer-events-none z-40 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-45deg] text-[100px] font-bold text-black/5 dark:text-white/5 select-none whitespace-nowrap">
          DEMO DEMO DEMO
        </div>
      </div>

      {/* Контент */}
      <div className="w-full h-full pt-12">
        {children}
      </div>

      {/* Скрипт блокировки */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              // Ждём загрузки iframe
              setTimeout(function() {
                try {
                  const iframe = document.querySelector('iframe[title*="Demo"]')
                  if (!iframe) return

                  const doc = iframe.contentDocument || iframe.contentWindow.document
                  if (!doc) return

                  // Блокируем ВСЁ по умолчанию
                  doc.body.style.pointerEvents = 'none'
                  doc.body.style.userSelect = 'none'

                  // Разблокируем только навигацию (левая панель) и фильтры
                  // Ищем типичные селекторы для навигации
                  const navSelectors = [
                    'nav', '.sidebar', '.side-nav', '.left-panel', '.menu',
                    '.navigation', '.nav-menu', '.tabs', '.tab-bar',
                    '[class*="nav"]', '[class*="sidebar"]', '[class*="menu"]',
                    '[class*="panel"]', '[class*="tab"]'
                  ]

                  // Разблокируем навигацию
                  navSelectors.forEach(selector => {
                    try {
                      const elements = doc.querySelectorAll(selector)
                      elements.forEach(el => {
                        el.style.pointerEvents = 'auto'
                        // Разблокируем ссылки и кнопки внутри навигации
                        const links = el.querySelectorAll('a, button, [role="button"], [role="tab"]')
                        links.forEach(link => {
                          link.style.pointerEvents = 'auto'
                          link.style.cursor = 'pointer'
                        })
                      })
                    } catch(e) {}
                  })

                  // Разблокируем фильтры (но не кнопки действий)
                  const filterSelectors = [
                    '[class*="filter"]', '[class*="search"]', '[class*="sort"]',
                    'input[type="search"]', 'input[type="text"]',
                    'select', '[class*="dropdown"]'
                  ]

                  filterSelectors.forEach(selector => {
                    try {
                      const elements = doc.querySelectorAll(selector)
                      elements.forEach(el => {
                        // Проверяем что это не кнопка действия
                        const isActionButton = 
                          el.tagName === 'BUTTON' && 
                          (el.textContent.match(/сохранить|загрузить|скачать|изменить|добавить|удалить|создать|экспорт|импорт|save|load|download|edit|add|delete|create|export|import/i) ||
                           el.className.match(/save|load|download|edit|add|delete|create|export|import/i))

                        if (!isActionButton) {
                          el.style.pointerEvents = 'auto'
                          el.style.cursor = 'pointer'
                        }
                      })
                    } catch(e) {}
                  })

                  // Блокируем все кнопки действий явно
                  const actionButtons = doc.querySelectorAll('button, input[type="button"], input[type="submit"], a[download]')
                  actionButtons.forEach(btn => {
                    const text = (btn.textContent || btn.value || '').toLowerCase()
                    const isAction = text.match(/сохранить|загрузить|скачать|изменить|добавить|удалить|создать|экспорт|импорт|войти|регистрация|save|load|download|edit|add|delete|create|export|import|login|register/i)

                    if (isAction || btn.tagName === 'BUTTON') {
                      btn.style.pointerEvents = 'none'
                      btn.style.opacity = '0.5'
                      btn.style.cursor = 'not-allowed'
                      btn.disabled = true

                      // Блокируем клик
                      btn.addEventListener('click', function(e) {
                        e.preventDefault()
                        e.stopPropagation()
                        return false
                      }, true)
                    }
                  })

                  // Блокируем формы
                  const forms = doc.querySelectorAll('form')
                  forms.forEach(form => {
                    form.addEventListener('submit', function(e) {
                      e.preventDefault()
                      return false
                    }, true)
                  })

                  // Блокируем поля ввода (кроме поиска/фильтров)
                  const inputs = doc.querySelectorAll('input, textarea, select')
                  inputs.forEach(input => {
                    const isSearch = input.type === 'search' || 
                                     input.placeholder?.match(/поиск|search|фильтр|filter/i) ||
                                     input.className?.match(/search|filter/i)

                    if (!isSearch) {
                      input.readOnly = true
                      input.disabled = true
                      input.style.pointerEvents = 'none'
                      input.style.opacity = '0.5'
                    }
                  })

                  // Блокируем контекстное меню
                  doc.addEventListener('contextmenu', function(e) {
                    e.preventDefault()
                    return false
                  })

                } catch(e) {
                  console.log('Demo protection error:', e)
                }
              }, 1000)
            })()
          `
        }}
      />
    </div>
  )
}
