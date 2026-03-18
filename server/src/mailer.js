import nodemailer from 'nodemailer'

export function createMailer() {
  const host = process.env.SMTP_HOST
  const port = Number(process.env.SMTP_PORT || 587)
  const secure = String(process.env.SMTP_SECURE || 'false') === 'true'
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS

  if (!host || !user || !pass) {
    throw new Error('Missing SMTP env vars (SMTP_HOST/SMTP_USER/SMTP_PASS)')
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  })
}

export async function sendOtpEmail({ to, code }) {
  const from = process.env.SMTP_FROM || process.env.SMTP2GO_FROM || process.env.SMTP_USER || ''
  const otpTtl = process.env.OTP_TTL_MINUTES || 10

  // Preferred: SMTP2GO REST API (uses api-... key)
  const smtp2goApiKey = process.env.SMTP2GO_API_KEY
  if (smtp2goApiKey) {
    const payload = {
      sender: from,
      to: [to],
      subject: 'Your PinkWizard verification code',
      text_body: `Your PinkWizard verification code is: ${code}\n\nThis code expires in ${otpTtl} minutes.`,
      html_body: `
        <div style="font-family: system-ui, Segoe UI, Arial; line-height: 1.5">
          <h2 style="margin:0 0 8px">Verify your email</h2>
          <p style="margin:0 0 12px">Your PinkWizard verification code is:</p>
          <div style="font-size:28px;font-weight:800;letter-spacing:6px">${code}</div>
          <p style="margin:12px 0 0;color:#555">This code expires in ${otpTtl} minutes.</p>
        </div>
      `,
    }

    const r = await fetch('https://api.smtp2go.com/v3/email/send', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-smtp2go-api-key': smtp2goApiKey,
      },
      body: JSON.stringify(payload),
    })

    if (!r.ok) {
      const text = await r.text().catch(() => '')
      throw new Error(`SMTP2GO API send failed: ${r.status} ${text}`)
    }

    return
  }

  // Fallback: SMTP relay with nodemailer
  const transport = createMailer()
  if (!from) throw new Error('Missing SMTP_FROM/SMTP2GO_FROM')

  await transport.sendMail({
    from,
    to,
    subject: 'Your PinkWizard verification code',
    text: `Your PinkWizard verification code is: ${code}\n\nThis code expires in ${otpTtl} minutes.`,
    html: `
      <div style="font-family: system-ui, Segoe UI, Arial; line-height: 1.5">
        <h2 style="margin:0 0 8px">Verify your email</h2>
        <p style="margin:0 0 12px">Your PinkWizard verification code is:</p>
        <div style="font-size:28px;font-weight:800;letter-spacing:6px">${code}</div>
        <p style="margin:12px 0 0;color:#555">This code expires in ${otpTtl} minutes.</p>
      </div>
    `,
  })
}

