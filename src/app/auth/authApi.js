import {
  deleteSignupDraft,
  getSignupDraft,
  readSession,
  readUsers,
  setSignupDraft,
  writeSession,
  writeUsers,
} from './storage.js'
import { deleteDashboard } from '../dashboard/dashboardStore.js'

function normalizeEmail(email) {
  return String(email || '')
    .trim()
    .toLowerCase()
}

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email }
}

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8787'

export function getInitialSession() {
  const session = readSession()
  if (!session?.user) return null
  return session
}

export async function requestSignup({ name, email, password }) {
  const e = normalizeEmail(email)
  const users = readUsers()
  const exists = users.some((u) => u.email === e)
  if (exists) {
    return { ok: false, error: 'Email already exists' }
  }
  try {
    const r = await fetch(`${API_BASE}/api/otp/request`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: e }),
    })
    const data = await r.json()
    if (!r.ok || !data?.ok) return { ok: false, error: data?.error || 'Failed to send OTP' }

    // Keep signup data until verification is completed.
    setSignupDraft(data.pendingId, {
      name: String(name || '').trim(),
      email: e,
      password: String(password || ''),
    })

    return {
      ok: true,
      pendingId: data.pendingId,
      // Keep signup info locally until OTP is verified.
      signupDraft: { name: String(name || '').trim(), email: e, password: String(password || '') },
    }
  } catch {
    return { ok: false, error: 'OTP server not reachable' }
  }
}

export async function resendVerification(pendingId) {
  try {
    const r = await fetch(`${API_BASE}/api/otp/resend`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ pendingId }),
    })
    const data = await r.json()
    if (!r.ok || !data?.ok) return { ok: false, error: data?.error || 'Resend failed' }
    return { ok: true }
  } catch {
    return { ok: false, error: 'OTP server not reachable' }
  }
}

export async function verifyEmail({ pendingId, code, signupDraft }) {
  const draft = signupDraft || getSignupDraft(pendingId)
  if (!draft?.email || !draft?.password) {
    return { ok: false, error: 'Missing signup info. Please sign up again.' }
  }
  try {
    const r = await fetch(`${API_BASE}/api/otp/verify`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ pendingId, code }),
    })
    const data = await r.json()
    if (!r.ok || !data?.ok) return { ok: false, error: data?.error || 'Verification failed' }
    if (normalizeEmail(data.email) !== normalizeEmail(draft.email)) {
      return { ok: false, error: 'Verified email mismatch' }
    }
  } catch {
    return { ok: false, error: 'OTP server not reachable' }
  }

  const users = readUsers()
  const exists = users.some((u) => u.email === normalizeEmail(draft.email))
  if (exists) return { ok: false, error: 'Email already exists' }

  const user = {
    id: crypto.randomUUID(),
    name: String(draft.name || '').trim() || 'User',
    email: normalizeEmail(draft.email),
    password: String(draft.password || ''),
  }
  const nextUsers = [user, ...users]
  writeUsers(nextUsers)

  const session = { user: publicUser(user) }
  writeSession(session)

  emitUsersUpdated()

  deleteSignupDraft(pendingId)
  return { ok: true, session }
}

export function login({ email, password }) {
  const e = normalizeEmail(email)
  const users = readUsers()
  const user = users.find((u) => u.email === e)
  if (!user || user.password !== String(password || '')) {
    return { ok: false, error: 'Invalid email or password' }
  }
  const session = { user: publicUser(user) }
  writeSession(session)
  return { ok: true, session }
}

// OTP removed from signup: create the user immediately and start a session.
export function signup({ name, email, password }) {
  const e = normalizeEmail(email)
  const users = readUsers()
  const exists = users.some((u) => u.email === e)
  if (exists) {
    return { ok: false, error: 'Email already exists' }
  }

  const user = {
    id: crypto.randomUUID(),
    name: String(name || '').trim() || 'User',
    email: e,
    password: String(password || ''),
  }
  const nextUsers = [user, ...users]
  writeUsers(nextUsers)

  const session = { user: publicUser(user) }
  writeSession(session)
  emitUsersUpdated()

  return { ok: true, session }
}

export function logout() {
  writeSession(null)
}

function emitUsersUpdated() {
  window.dispatchEvent(new Event('pw_users_updated'))
}

export function updateUser({ id, name, email, password }) {
  const users = readUsers()
  const idx = users.findIndex((u) => u.id === id)
  if (idx < 0) return { ok: false, error: 'User not found' }

  const nextName = String(name ?? users[idx].name ?? '').trim() || 'User'
  const nextEmail = email == null ? users[idx].email : normalizeEmail(email)

  const emailTaken = users.some((u) => u.id !== id && u.email === nextEmail)
  if (emailTaken) return { ok: false, error: 'Email already exists' }

  const nextUser = {
    ...users[idx],
    name: nextName,
    email: nextEmail,
    ...(password ? { password: String(password) } : null),
  }

  const nextUsers = [...users]
  nextUsers[idx] = nextUser
  writeUsers(nextUsers)

  const session = readSession()
  if (session?.user?.id === id) {
    writeSession({ user: publicUser(nextUser) })
  }

  emitUsersUpdated()
  return { ok: true }
}

export function deleteUser(id) {
  const users = readUsers()
  const nextUsers = users.filter((u) => u.id !== id)
  if (nextUsers.length === users.length) return { ok: false, error: 'User not found' }
  writeUsers(nextUsers)

  deleteDashboard(id)

  const session = readSession()
  if (session?.user?.id === id) {
    writeSession(null)
  }

  emitUsersUpdated()
  return { ok: true }
}

