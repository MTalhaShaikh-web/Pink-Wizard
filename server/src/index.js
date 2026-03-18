import fs from 'node:fs'
import dotenv from 'dotenv'
import cors from 'cors'
import express from 'express'
import { createOtp, resendOtp, verifyOtp } from './otpStore.js'
import { sendOtpEmail } from './mailer.js'

// Load environment variables.
// Default: .env
// Fallback: server.env (because you already created it that way)
dotenv.config()
if (!process.env.SMTP_USER && fs.existsSync('./server.env')) {
  dotenv.config({ path: './server.env' })
}

const app = express()
app.use(express.json())
app.use(
  cors({
    origin: true,
    credentials: false,
  }),
)

app.get('/api/health', (req, res) => {
  res.json({ ok: true })
})

app.post('/api/otp/request', async (req, res) => {
  const email = String(req.body?.email || '').trim()
  if (!email) return res.status(400).json({ ok: false, error: 'Email is required' })

  const { id, code } = createOtp(email)
  try {
    await sendOtpEmail({ to: email, code })
    return res.json({ ok: true, pendingId: id })
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Failed to send OTP email:', e?.message || e)
    const msg =
      String(e?.message || '').includes('Missing SMTP env vars')
        ? 'SMTP is not configured. Create server/.env (see server/.env.example).'
        : `Failed to send OTP email: ${String(e?.message || e || '')}`
    return res.status(500).json({ ok: false, error: msg })
  }
})

app.post('/api/otp/resend', async (req, res) => {
  const pendingId = String(req.body?.pendingId || '').trim()
  if (!pendingId) return res.status(400).json({ ok: false, error: 'pendingId is required' })

  const r = resendOtp(pendingId)
  if (!r.ok) return res.status(400).json(r)

  try {
    await sendOtpEmail({ to: r.email, code: r.code })
    return res.json({ ok: true })
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Failed to resend OTP email:', e?.message || e)
    return res
      .status(500)
      .json({ ok: false, error: `Failed to resend OTP email: ${String(e?.message || e || '')}` })
  }
})

app.post('/api/otp/verify', (req, res) => {
  const pendingId = String(req.body?.pendingId || '').trim()
  const code = String(req.body?.code || '').trim()
  if (!pendingId || !code) {
    return res.status(400).json({ ok: false, error: 'pendingId and code are required' })
  }
  const r = verifyOtp(pendingId, code)
  if (!r.ok) return res.status(400).json(r)
  return res.json({ ok: true, email: r.email })
})

const port = Number(process.env.PORT || 8787)
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`OTP server listening on http://localhost:${port}`)
})

