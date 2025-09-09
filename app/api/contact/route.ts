import nodemailer from 'nodemailer'
import { NextResponse } from 'next/server'

export async function POST(req: Request){
  const form = await req.formData()
  // Honeypot
  if ((form.get('website') as string) || '') {
    return NextResponse.json({ ok: true })
  }
  const name = String(form.get('name') || '').trim()
  const email = String(form.get('email') || '').trim()
  const message = String(form.get('message') || '').trim()
  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Invalid' }, { status: 400 })
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.hostinger.com',
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER || 'sylvana@soliswebtech.com',
      pass: process.env.SMTP_PASS || ''
    }
  })

  try{
    await transporter.sendMail({
      from: `Solis Web Tech <${process.env.SMTP_USER || 'sylvana@soliswebtech.com'}>`,
      to: process.env.SITE_TO || 'sylvana@soliswebtech.com',
      replyTo: `${name} <${email}>`,
      subject: 'New enquiry from Solis Web Tech website',
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`
    })
    return NextResponse.json({ ok: true })
  }catch(e){
    return NextResponse.json({ error: 'Send fail' }, { status: 500 })
  }
}