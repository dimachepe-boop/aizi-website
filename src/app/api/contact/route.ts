import { NextResponse } from 'next/server'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  message: z.string().min(10),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const validated = contactSchema.parse(body)

    // Логируем заявку
    console.log('New contact request:', {
      name: validated.name,
      email: validated.email,
      phone: validated.phone,
      message: validated.message,
      timestamp: new Date().toISOString(),
    })

    // TODO: Подключить отправку email через Resend
    /*
    const { Resend } = await import('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)

    // Отправка уведомления тебе
    await resend.emails.send({
      from: 'Aizi Website <noreply@aizi.ru>',
      to: ['dimachepe@gmail.com'],
      subject: `Новая заявка с сайта от ${validated.name}`,
      html: `
        <h2>Новая заявка на связь</h2>
        <p><strong>Имя:</strong> ${validated.name}</p>
        <p><strong>Email:</strong> ${validated.email}</p>
        <p><strong>Телефон:</strong> ${validated.phone}</p>
        <p><strong>Вопрос:</strong></p>
        <p>${validated.message}</p>
        <hr>
        <p><em>Отправлено: ${new Date().toLocaleString('ru-RU')}</em></p>
      `
    })

    // Автоответ клиенту
    await resend.emails.send({
      from: 'Aizi <noreply@aizi.ru>',
      to: [validated.email],
      subject: 'Спасибо за обращение!',
      html: `
        <h2>Здравствуйте, ${validated.name}!</h2>
        <p>Мы получили вашу заявку и свяжемся с вами в ближайшее время.</p>
        <p>Ваш вопрос: ${validated.message}</p>
        <hr>
        <p>С уважением,<br>Команда Aizi</p>
      `
    })
    */

    // TODO: Сохранить в Supabase
    /*
    const { createClient } = await import('@supabase/supabase-js')
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    await supabase.from('contact_requests').insert([{
      name: validated.name,
      email: validated.email,
      phone: validated.phone,
      message: validated.message,
      created_at: new Date().toISOString()
    }])
    */

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Ошибка отправки заявки' },
      { status: 500 }
    )
  }
}
