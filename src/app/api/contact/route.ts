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

    // Отправка через Resend
    const { Resend } = await import('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)

    // Отправка уведомления тебе
    await resend.emails.send({
      from: 'Aizi Website <onboarding@resend.dev>',
      to: ['dimachepe@gmail.com'],
      subject: `Новая заявка с сайта от ${validated.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1e293b; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">
            Новая заявка на связь
          </h2>

          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Имя:</strong> ${validated.name}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> ${validated.email}</p>
            <p style="margin: 10px 0;"><strong>Телефон:</strong> ${validated.phone}</p>
          </div>

          <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0 0 10px 0;"><strong>Вопрос:</strong></p>
            <p style="margin: 0; color: #334155;">${validated.message}</p>
          </div>

          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;">
          <p style="color: #64748b; font-size: 12px;">
            Отправлено: ${new Date().toLocaleString('ru-RU')}
          </p>
        </div>
      `
    })

    // Автоответ клиенту
    await resend.emails.send({
      from: 'Aizi <onboarding@resend.dev>',
      to: [validated.email],
      subject: 'Спасибо за обращение!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1e293b;">Здравствуйте, ${validated.name}!</h2>

          <p>Мы получили вашу заявку и свяжемся с вами в ближайшее время.</p>

          <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; color: #64748b; font-size: 14px;">
              Ваш вопрос: "${validated.message}"
            </p>
          </div>

          <p>С уважением,<br><strong>Команда Aizi</strong></p>

          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;">
          <p style="color: #94a3b8; font-size: 12px;">
            Это автоматическое письмо. Пожалуйста, не отвечайте на него.
          </p>
        </div>
      `
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Ошибка отправки заявки' },
      { status: 500 }
    )
  }
}
