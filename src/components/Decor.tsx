'use client'

interface DecorProps {
  variant?: 'blue' | 'purple' | 'mixed'
  position?: 'top-right' | 'bottom-left' | 'both'
}

export default function Decor({ variant = 'blue', position = 'both' }: DecorProps) {
  const colors = {
    blue: 'bg-blue-500/5',
    purple: 'bg-purple-500/5',
    mixed: 'bg-gradient-to-br from-blue-500/5 to-purple-500/5'
  }

  return (
    <>
      {position === 'top-right' || position === 'both' ? (
        <div className={`absolute top-32 right-10 w-96 h-96 ${colors[variant]} rounded-full blur-3xl pointer-events-none`} />
      ) : null}
      {position === 'bottom-left' || position === 'both' ? (
        <div className={`absolute bottom-32 left-10 w-[500px] h-[500px] ${colors[variant]} rounded-full blur-3xl pointer-events-none`} />
      ) : null}
    </>
  )
}
