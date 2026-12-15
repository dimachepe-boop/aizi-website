'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const subscribeSchema = z.object({
  email: z.string().email('Введите корректный email'),
  name: z.string().optional(),
  source: z.string(),
})

type SubscribeForm = z.infer<typeof subscribeSchema>

interface EmailFormProps {
  source: 'hub' | 'lab' | 'general'
  title?: string
  description?: string
  buttonText?: string
}

export default function EmailForm({ 
  source, 
  title = '',
  description = '',
  buttonText = 'Отправить'
}: EmailFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SubscribeForm>({
    resolver: zodResolver(subscribeSchema),
    defaultValues: { source },
  })

  const onSubmit = async (data: SubscribeForm) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setIsSubmitted(true)
        reset()
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-white font-semibold mb-2">Заявка принята!</h3>
        <p className="text-gray-400 text-sm">Мы свяжемся с вами в ближайшее время.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {title && <h3 className="text-xl font-bold text-white">{title}</h3>}
      {description && <p className="text-gray-400 text-sm">{description}</p>}

      <div>
        <input
          type="text"
          placeholder="Ваше имя (необязательно)"
          {...register('name')}
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-white/30 focus:outline-none transition-colors"
        />
      </div>

      <div>
        <input
          type="email"
          placeholder="Email *"
          {...register('email')}
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-white/30 focus:outline-none transition-colors"
        />
        {errors.email && (
          <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
        )}
      </div>

      <input type="hidden" {...register('source')} />

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-white text-black font-semibold py-3 px-6 rounded-xl hover:bg-gray-200 disabled:opacity-50 transition-all"
      >
        {isLoading ? 'Отправка...' : buttonText}
      </button>

      <p className="text-xs text-gray-500 text-center">
        Нажимая кнопку, вы соглашаетесь с{' '}
        <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-gray-300">
          политикой конфиденциальности
        </a>
      </p>
    </form>
  )
}
