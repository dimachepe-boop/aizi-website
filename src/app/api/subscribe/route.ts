import { NextResponse } from 'next/server'
import { z } from 'zod'

const subscribeSchema = z.object({
  email: z.string().email(),
  name: z.string().optional(),
  source: z.enum(['hub', 'lab', 'general']),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const validated = subscribeSchema.parse(body)

    // Здесь будет логика сохранения в Supabase и отправки email через Resend
    // Пока просто логируем и возвращаем успех

    console.log('New subscription:', {
      email: validated.email,
      name: validated.name || 'Not provided',
      source: validated.source,
      timestamp: new Date().toISOString(),
    })

    // TODO: Раскомментировать при подключении Supabase
    /*
    const { createClient } = await import('@supabase/supabase-js')
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    const { error } = await supabase
      .from('subscribers')
      .insert([
        { 
          email: validated.email, 
          name: validated.name,
          source: validated.source,
          created_at: new Date().toISOString()
        }
      ])

    if (error) throw error
    */

    // TODO: Раскомментировать при подключении Resend
    /*
    const { Resend } = await import('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)

    await resend.emails.send({
      from: 'Azi <noreply@azi.ru>',
      to: [validated.email],
      subject: 'Спасибо за заявку!',
      html: '<p>Мы свяжемся с вами в ближайшее время.</p>'
    })

    // Уведомление админу
    await resend.emails.send({
      from: 'Azi Website <noreply@azi.ru>',
      to: [process.env.CONTACT_EMAIL!],
      subject: 'Новая заявка с сайта',
      html: `
        <p>Email: ${validated.email}</p>
        <p>Имя: ${validated.name || 'Не указано'}</p>
        <p>Источник: ${validated.source}</p>
      `
    })
    */

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Subscription error:', error)
    return NextResponse.json(
      { error: 'Ошибка обработки заявки' },
      { status: 500 }
    )
  }
}
