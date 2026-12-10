'use client'

interface DecorProps {
  variant?: 'white' | 'gray' | 'subtle'
  position?: 'top-right' | 'bottom-left' | 'both'
}

export default function Decor({ variant = 'white', position = 'both' }: DecorProps) {
  const styles = {
    white: 'decor-white',
    gray: 'decor-gray',
    subtle: 'bg-white/[0.02] rounded-full blur-[100px]'
  }

  return (
    <>
      {position === 'top-right' || position === 'both' ? (
        <div className={`absolute top-32 right-10 w-[400px] h-[400px] ${styles[variant]} pointer-events-none`} />
      ) : null}
      {position === 'bottom-left' || position === 'both' ? (
        <div className={`absolute bottom-32 left-10 w-[500px] h-[500px] ${styles[variant]} pointer-events-none`} />
      ) : null}
    </>
  )
}
