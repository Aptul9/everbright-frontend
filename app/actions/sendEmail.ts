'use server'

import nodemailer from 'nodemailer'
import { areas, emailError, isRequestType, nameError, requestTypes, roles } from '@/lib/contact'

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export async function sendEmail(formData: FormData) {
  const read = (name: string, max: number) =>
    String(formData.get(name) ?? '')
      .trim()
      .slice(0, max)

  const nome = read('nome', 200).replace(/\s+/g, ' ')
  const email = read('email', 254)
  const azienda = read('azienda', 200)
  const messaggio = read('msg', 10000)
  const tipo = read('tipo', 40)

  if (nameError(nome) || emailError(email) || !isRequestType(tipo)) {
    return { success: false }
  }

  const hiring = tipo === 'professionisti'
  const scelte = (hiring ? roles : areas).filter((name) => formData.getAll('aree').includes(name))
  const righe = [
    ['Nome', nome],
    ['Email', email],
    ['Azienda', azienda || 'Non specificata'],
    ['Oggetto', requestTypes[tipo].label],
    [hiring ? 'Profili' : 'Servizi', scelte.join(', ') || 'Non specificati'],
  ]

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    tls: {
      rejectUnauthorized: false,
    },
  })

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO,
      replyTo: email,
      subject: `Nuovo contatto: ${nome} (${requestTypes[tipo].label})`,
      text: `${righe.map(([label, value]) => `${label}: ${value}`).join('\n')}\n\nMessaggio:\n${messaggio || 'Nessun messaggio'}\n`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
          <h2>Nuovo messaggio dal sito</h2>
          ${righe.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`).join('\n')}
          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;" />
          <p style="white-space: pre-wrap;">${escapeHtml(messaggio || 'Nessun messaggio')}</p>
        </div>`,
    })
    return { success: true }
  } catch (error) {
    console.error('Contact email failed:', error)
    return { success: false }
  }
}
