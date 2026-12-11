'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface DemoWrapperProps {
  children: React.ReactNode
  title: string
  demoUrl: string
}

export default function DemoWrapper({ children, title, demoUrl }: DemoWrapperProps) {
  const [timeLeft, setTimeLeft] = useState(180)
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
      <div className="absolute top-0 left-0 right-0 z-50 bg-black text-white px-4 py-3 flex items-center justify-between border-b border-gray-800">
        <div className="flex items-center gap-3">
          <span className="text-xl">🔒</span>
          <div>
            <div className="font-bold text-sm">Демо-режим — только просмотр</div>
            <div className="text-xs text-gray-400">Редактирование недоступно</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className={`text-sm font-mono px-3 py-1 rounded ${timeLeft <= 30 ? 'bg-red-600 animate-pulse' : 'bg-gray-800'}`}>
            ⏱️ {formatTime(timeLeft)}
          </div>

          <Link
            href="/#contact"
            className="bg-white text-black text-sm font-bold px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Полный доступ →
          </Link>
        </div>
      </div>

      {/* Предупреждение */}
      {showWarning && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 bg-red-600 text-white px-4 py-2 rounded-lg shadow-xl animate-bounce text-center">
          <div className="text-sm font-bold">⏰ Осталось {formatTime(timeLeft)}</div>
        </div>
      )}

      {/* Контент */}
      <div className="w-full h-full pt-16">
        {children}
      </div>

      {/* Скрипт блокировки — работает через postMessage с iframe */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              // Ждём загрузки iframe
              const iframe = document.querySelector('iframe[title*="Demo"]');
              if (!iframe) return;

              iframe.addEventListener('load', function() {
                try {
                  const doc = iframe.contentDocument || iframe.contentWindow.document;
                  if (!doc) return;

                  // 1. Блокируем ВСЕ формы
                  const forms = doc.querySelectorAll('form');
                  forms.forEach(form => {
                    form.addEventListener('submit', function(e) {
                      e.preventDefault();
                      e.stopPropagation();
                      return false;
                    }, true);
                  });

                  // 2. Блокируем ВСЕ поля ввода (input, textarea, select)
                  const inputs = doc.querySelectorAll('input, textarea, select');
                  inputs.forEach(input => {
                    input.readOnly = true;
                    input.disabled = true;
                    input.style.pointerEvents = 'none';
                    input.style.opacity = '0.5';
                    input.style.cursor = 'not-allowed';
                  });

                  // 3. Блокируем ВСЕ кнопки (кроме навигации)
                  const buttons = doc.querySelectorAll('button, input[type="button"], input[type="submit"]');
                  buttons.forEach(btn => {
                    // Проверяем — это кнопка действия или навигации?
                    const text = (btn.textContent || btn.value || '').toLowerCase();
                    const isNav = text.match(/назад|back|меню|menu|главная|home|список|list|магазин|store|статья|article|подробнее|details/i);

                    if (!isNav) {
                      // Блокируем кнопку действия
                      btn.disabled = true;
                      btn.style.pointerEvents = 'none';
                      btn.style.opacity = '0.4';
                      btn.style.cursor = 'not-allowed';

                      btn.addEventListener('click', function(e) {
                        e.preventDefault();
                        e.stopPropagation();
                        return false;
                      }, true);
                    }
                  });

                  // 4. Блокируем ссылки на действия (но не навигацию)
                  const links = doc.querySelectorAll('a[href]');
                  links.forEach(link => {
                    const href = link.getAttribute('href') || '';
                    const text = (link.textContent || '').toLowerCase();

                    // Это действие? (добавить, удалить, изменить, сохранить)
                    const isAction = text.match(/добавить|удалить|изменить|сохранить|создать|редактировать|add|delete|edit|save|create/i) ||
                                     href.match(/add|delete|edit|save|create|remove/i);

                    if (isAction) {
                      link.addEventListener('click', function(e) {
                        e.preventDefault();
                        e.stopPropagation();
                        return false;
                      }, true);
                      link.style.pointerEvents = 'none';
                      link.style.opacity = '0.4';
                      link.style.cursor = 'not-allowed';
                    }
                  });

                  // 5. Блокируем контекстное меню
                  doc.addEventListener('contextmenu', function(e) {
                    e.preventDefault();
                    return false;
                  });

                  // 6. Блокируем горячие клавиши
                  doc.addEventListener('keydown', function(e) {
                    // Ctrl+S, Ctrl+P, Ctrl+C, Ctrl+U
                    if ((e.ctrlKey || e.metaKey) && ['s', 'p', 'c', 'u'].includes(e.key.toLowerCase())) {
                      e.preventDefault();
                      return false;
                    }
                  });

                  console.log('Demo protection activated');
                } catch(e) {
                  console.log('Demo protection error:', e);
                }
              });
            })();
          `
        }}
      />
    </div>
  )
}
