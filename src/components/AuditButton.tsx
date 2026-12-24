'use client'

export default function AuditButton({
  text = 'Получить аудит бизнеса',
  variant = 'primary',
}: {
  text?: string
  variant?: 'primary' | 'outline'
}) {
  const openContact = () => window.dispatchEvent(new Event('open-contact'))

  const base =
    'inline-flex items-center gap-2 text-sm font-semibold px-8 py-4 rounded-full transition-all cursor-pointer'
  const styles =
    variant === 'primary'
      ? 'bg-ORANGE-500 text-white hover:bg-ORANGE-600'
      : 'border border-white/20 text-white hover:bg-white/10'

  return (
    <button type="button" onClick={openContact} className={`${base} ${styles}`}>
      {text}
    </button>
  )
}
