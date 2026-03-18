const OTP_TTL_MS = (Number(process.env.OTP_TTL_MINUTES || 10) || 10) * 60 * 1000

/** @type {Map<string, {email: string, code: string, createdAt: number, expiresAt: number}>} */
const pending = new Map()

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase()
}

function genCode() {
  return String(Math.floor(100000 + Math.random() * 900000))
}

export function createOtp(email) {
  const e = normalizeEmail(email)
  const id = crypto.randomUUID()
  const code = genCode()
  const createdAt = Date.now()
  const expiresAt = createdAt + OTP_TTL_MS
  pending.set(id, { email: e, code, createdAt, expiresAt })
  return { id, email: e, code, expiresAt }
}

export function resendOtp(id) {
  const item = pending.get(id)
  if (!item) return { ok: false, error: 'OTP request not found' }
  if (item.expiresAt <= Date.now()) return { ok: false, error: 'OTP expired' }
  const code = genCode()
  pending.set(id, { ...item, code })
  return { ok: true, email: item.email, code, expiresAt: item.expiresAt }
}

export function verifyOtp(id, code) {
  const item = pending.get(id)
  if (!item) return { ok: false, error: 'OTP request not found' }
  if (item.expiresAt <= Date.now()) return { ok: false, error: 'OTP expired' }
  if (String(code || '').trim() !== item.code) return { ok: false, error: 'Invalid OTP' }
  pending.delete(id)
  return { ok: true, email: item.email }
}

