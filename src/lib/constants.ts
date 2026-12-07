export interface Product {
  id: string
  name: string
  description: string
  status: 'available' | 'soon' | 'beta'
  category: string
}

export const HUB_PRODUCTS: Product[] = [
  {
    id: 'audit',
    name: 'AI Аудит',
    description: 'Комплексный анализ бизнес-процессов компании для определения точек внедрения искусственного интеллекта',
    status: 'available',
    category: 'Консалтинг'
  },
  {
    id: 'chat-support',
    name: 'Chat Support AI',
    description: 'Интеллектуальный бот для автоматизации клиентской поддержки 24/7',
    status: 'beta',
    category: 'Автоматизация'
  },
  {
    id: 'doc-analyzer',
    name: 'Doc Analyzer',
    description: 'Автоматический анализ и извлечение данных из документов, договоров и отчетов',
    status: 'soon',
    category: 'Документы'
  },
  {
    id: 'sales-assistant',
    name: 'Sales Assistant',
    description: 'ИИ-помощник для отдела продаж: скрипты, анализ звонков, прогнозирование сделок',
    status: 'soon',
    category: 'Продажи'
  },
  {
    id: 'hr-screening',
    name: 'HR Screening',
    description: 'Автоматический скрининг резюме и первичные собеседования с кандидатами',
    status: 'soon',
    category: 'HR'
  },
  {
    id: 'marketing-content',
    name: 'Content Generator',
    description: 'Генерация маркетинговых материалов, постов и рекламных текстов',
    status: 'soon',
    category: 'Маркетинг'
  },
  {
    id: 'analytics',
    name: 'AI Analytics',
    description: 'Умная аналитика данных бизнеса с прогнозированием и рекомендациями',
    status: 'soon',
    category: 'Аналитика'
  }
]

export const LAB_COURSES = [
  {
    id: 'basics',
    title: 'Основы ИИ для профессионалов',
    description: 'Базовый курс по работе с нейросетями для повседневных задач',
    level: 'Начальный',
    duration: '2 недели'
  },
  {
    id: 'prompts',
    title: 'Промпт-инжиниринг',
    description: 'Как эффективно общаться с ИИ для получения точных результатов',
    level: 'Средний',
    duration: '1 неделя'
  },
  {
    id: 'automation',
    title: 'Автоматизация workflows',
    description: 'Настройка автоматических процессов с помощью ИИ-инструментов',
    level: 'Продвинутый',
    duration: '3 недели'
  }
]
