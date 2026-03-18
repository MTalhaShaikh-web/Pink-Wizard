const USERS_KEY = 'pw_users_v1'
const SESSION_KEY = 'pw_session_v1'
const PENDING_KEY = 'pw_pending_verifications_v1'
const SIGNUP_DRAFTS_KEY = 'pw_signup_drafts_v1'

function safeJsonParse(value, fallback) {
  try {
    if (typeof value !== 'string' || !value) return fallback
    return JSON.parse(value)
  } catch {
    return fallback
  }
}

export function readUsers() {
  return safeJsonParse(localStorage.getItem(USERS_KEY), [])
}

export function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function readSession() {
  return safeJsonParse(localStorage.getItem(SESSION_KEY), null)
}

export function writeSession(session) {
  if (!session) {
    localStorage.removeItem(SESSION_KEY)
    return
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function readPendingVerifications() {
  return safeJsonParse(localStorage.getItem(PENDING_KEY), [])
}

export function writePendingVerifications(items) {
  localStorage.setItem(PENDING_KEY, JSON.stringify(items))
}

export function readSignupDrafts() {
  return safeJsonParse(localStorage.getItem(SIGNUP_DRAFTS_KEY), {})
}

export function writeSignupDrafts(itemsById) {
  localStorage.setItem(SIGNUP_DRAFTS_KEY, JSON.stringify(itemsById))
}

export function getSignupDraft(pendingId) {
  const drafts = readSignupDrafts()
  return drafts[pendingId] || null
}

export function setSignupDraft(pendingId, draft) {
  const drafts = readSignupDrafts()
  drafts[pendingId] = draft
  writeSignupDrafts(drafts)
}

export function deleteSignupDraft(pendingId) {
  const drafts = readSignupDrafts()
  if (drafts[pendingId]) {
    delete drafts[pendingId]
    writeSignupDrafts(drafts)
  }
}

