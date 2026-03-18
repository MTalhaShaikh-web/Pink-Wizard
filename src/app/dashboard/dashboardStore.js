const KEY = 'pw_dashboard_v1'

function safeJsonParse(value, fallback) {
  try {
    if (!value) return fallback
    return JSON.parse(value)
  } catch {
    return fallback
  }
}

function readAll() {
  return safeJsonParse(localStorage.getItem(KEY), {})
}

function writeAll(all) {
  localStorage.setItem(KEY, JSON.stringify(all))
}

function defaultState(userId) {
  const now = new Date().toISOString()
  return {
    userId,
    createdAt: now,
    updatedAt: now,
    profile: {
      businessName: '',
      completed: false,
    },
    stats: {
      points: 0,
    },
    activities: [],
    tasks: [],
    leads: [
      { id: crypto.randomUUID(), stage: 'cold', createdAt: now },
      { id: crypto.randomUUID(), stage: 'warm', createdAt: now },
      { id: crypto.randomUUID(), stage: 'hot', createdAt: now },
    ],
  }
}

export function getDashboard(userId) {
  const all = readAll()
  if (!all[userId]) {
    all[userId] = defaultState(userId)
    writeAll(all)
  }
  return all[userId]
}

export function setDashboard(userId, next) {
  const all = readAll()
  all[userId] = { ...next, updatedAt: new Date().toISOString() }
  writeAll(all)
  window.dispatchEvent(new Event('pw_dashboard_updated'))
}

export function deleteDashboard(userId) {
  const all = readAll()
  if (!all[userId]) return
  delete all[userId]
  writeAll(all)
  window.dispatchEvent(new Event('pw_dashboard_updated'))
}

