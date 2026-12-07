interface Product {
  id: string
  name: string
  description: string
  status: 'available' | 'soon' | 'beta'
  category: string
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const statusConfig = {
    available: { text: 'Доступно', color: 'bg-green-600' },
    beta: { text: 'Бета', color: 'bg-yellow-600' },
    soon: { text: 'Скоро', color: 'bg-slate-600' },
  }

  const status = statusConfig[product.status]

  return (
    <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-800 card-hover hover:border-blue-500/50">
      <div className="flex justify-between items-start mb-4">
        <span className={`text-xs px-2 py-1 rounded ${status.color}`}>
          {status.text}
        </span>
        <span className="text-xs text-slate-500">{product.category}</span>
      </div>

      <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
      <p className="text-slate-400 text-sm mb-4 line-clamp-3">{product.description}</p>

      {product.status === 'available' ? (
        <button className="w-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors">
          Попробовать
        </button>
      ) : product.status === 'beta' ? (
        <button className="w-full bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors">
          Запросить доступ
        </button>
      ) : (
        <button className="w-full bg-slate-800 text-slate-400 text-sm font-medium py-2 px-4 rounded-lg cursor-not-allowed" disabled>
          Скоро
        </button>
      )}
    </div>
  )
}
