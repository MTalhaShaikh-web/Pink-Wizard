const KEY_PREFIX = 'pw_theme_v1'

export function getTheme(userId) {
  if (!userId) return 'light'
  const v = localStorage.getItem(`${KEY_PREFIX}_${userId}`)
  if (v === 'dark' || v === 'light') return v
  return 'light'
}

export function setTheme(userId, theme) {
  if (!userId) return
  const next = theme === 'dark' ? 'dark' : 'light'
  localStorage.setItem(`${KEY_PREFIX}_${userId}`, next)
  window.dispatchEvent(new Event('pw_theme_updated'))
}

