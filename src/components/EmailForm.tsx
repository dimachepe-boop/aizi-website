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
  title = 'Оставьте заявку',
  description = 'Мы свяжемся с вами и расскажем о запуске',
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
    defaultValues: {
      source,
    },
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
      <div className="p-6 bg-green-900/20 border border-green-700 rounded-xl text-center">
        <div className="text-green-400 text-xl mb-2">✓</div>
        <h3 className="text-white font-semibold mb-2">Заявка принята!</h3>
        <p className="text-slate-300 text-sm">Мы свяжемся с вами в ближайшее время.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="text-slate-400 text-sm">{description}</p>

      <div>
        <input
          type="text"
          placeholder="Ваше имя (необязательно)"
          {...register('name')}
          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <input
          type="email"
          placeholder="Email *"
          {...register('email')}
          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
        />
        {errors.email && (
          <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
        )}
      </div>

      <input type="hidden" {...register('source')} />

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
      >
        {isLoading ? 'Отправка...' : buttonText}
      </button>
    </form>
  )
}
