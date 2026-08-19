import nodemailer from 'nodemailer'

const host = process.env.ZOHO_SMTP_HOST || 'smtp.zoho.eu'
const port = parseInt(process.env.ZOHO_SMTP_PORT || '465', 10)
const user = process.env.ZOHO_SMTP_USER || ''
const pass = process.env.ZOHO_SMTP_PASS || ''
const from = process.env.ZOHO_SMTP_FROM || 'ProRisk Formations <contact@prorisk-formations.com>'

export const transporter = nodemailer.createTransport({
  host,
  port,
  secure: port === 465,
  auth: user && pass ? { user, pass } : undefined,
})

export async function sendMail(
  to: string,
  subject: string,
  html: string,
  opts?: { replyTo?: string },
): Promise<boolean> {
  try {
    await transporter.sendMail({
      from,
      to,
      subject,
      html,
      ...(opts?.replyTo ? { replyTo: opts.replyTo } : {}),
    })
    console.log(`[mail] sent to ${to} — "${subject}"`)
    return true
  } catch (err) {
    console.error(`[mail] error sending to ${to}:`, (err as Error).message)
    return false
  }
}
