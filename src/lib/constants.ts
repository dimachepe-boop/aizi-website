export interface Product {
  id: string
  name: string
  description: string
  status: 'available' | 'soon' | 'beta'
  category: string
}

export const HUB_PRODUCTS: Product[] = [
  {
    id: 'cost',
    name: 'Cost Control',
    description: 'Управление затратами сети магазинов. Контроль расходов, анализ себестоимости.',
    status: 'available',
    category: 'Финансы'
  },
  {
    id: 'profit',
    name: 'Profit',
    description: 'Анализ прибыльности. Отслеживание доходов, расчет маржинальности.',
    status: 'available',
    category: 'Аналитика'
  },
  {
    id: 'rent',
    name: 'Rent Control',
    description: 'Управление арендой. Договоры, платежи, индексация.',
    status: 'available',
    category: 'Операции'
  },
  {
    id: 'hr',
    name: 'HR Hunter',
    description: 'Рекрутинг и управление персоналом. Вакансии, кандидаты.',
    status: 'available',
    category: 'HR'
  },
  {
    id: 'vm',
    name: 'VM Demo',
    description: 'Визуальный мерчандайзинг. Планограммы, выкладка.',
    status: 'beta',
    category: 'Ритейл'
  },
  {
    id: 'priority',
    name: 'Priority',
    description: 'Управление задачами. Интеграция с Apple Notes и Calendar.',
    status: 'available',
    category: 'Продуктивность'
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
