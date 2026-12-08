# Azi Website

## Быстрый просмотр (без установки)

Откройте файл `index.html` в браузере — это статическая версия сайта.

## Полная версия (Next.js)

### Требования
- Node.js 18+ 
- npm или yarn

### Установка и запуск

```bash
# 1. Перейдите в папку проекта
cd azi-website

# 2. Установите зависимости
npm install

# 3. Запустите dev-сервер
npm run dev

# 4. Откройте http://localhost:3000
```

### Деплой на Vercel (рекомендуется)

1. Создайте аккаунт на [vercel.com](https://vercel.com)
2. Установите Vercel CLI: `npm i -g vercel`
3. Выполните: `vercel login`
4. В папке проекта выполните: `vercel`
5. Следуйте инструкциям — сайт будет задеплоен за 2 минуты

### Структура проекта

- `index.html` — статическая версия для быстрого просмотра
- `src/app/page.tsx` — главная страница
- `src/app/hub/page.tsx` — Azi Hub (B2B продукты)
- `src/app/lab/page.tsx` — Azi Lab (обучение)
- `src/components/` — компоненты (Header, Footer, EmailForm, ProductCard)
- `src/lib/constants.ts` — данные продуктов и курсов

### Настройка форм

Формы сейчас работают в демо-режиме. Для реального сбора заявок:

1. Создайте проект на [supabase.com](https://supabase.com)
2. Создайте таблицу `subscribers` с полями: email, name, source, created_at
3. Заполните `.env.local` данными из Supabase
4. Раскомментируйте код в `src/app/api/subscribe/route.ts`

### Контакты для связи

- Email: hello@azi.ru
- Telegram: @azi_support


---
Deploy trigger: 2026-12-08T15:35:47.538583
