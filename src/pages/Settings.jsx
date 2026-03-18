import { useEffect, useState } from 'react'
import { useAuth } from '../app/auth/useAuth.js'
import { useDashboardData } from '../app/dashboard/useDashboardData.js'
import { getTheme, setTheme } from '../app/settings/themeStore.js'

export function SettingsPage() {
  const { user } = useAuth()
  const { state, actions } = useDashboardData(user.id)
  const [businessName, setBusinessName] = useState(state.profile.businessName || '')
  const [themeMode, setThemeMode] = useState(() => getTheme(user.id))

  useEffect(() => {
    setThemeMode(getTheme(user.id))
  }, [user.id])

  function applyTheme(next) {
    setTheme(user.id, next)
    setThemeMode(next)
  }

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1 className="pageTitle">Settings</h1>
          <div className="pageSub">Per-user settings stored locally.</div>
        </div>
      </div>

      <div className="panel">
        <div className="panelHead">
          <h2>Business profile</h2>
          <button
            className="ghostBtn"
            type="button"
            onClick={() => actions.completeProfile(businessName)}
          >
            Save
          </button>
        </div>

        <div className="quickRow">
          <input
            className="miniInput"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Business name"
          />
          <div className="pageSub">
            Status: {state.profile.completed ? 'Completed' : 'Not completed'}
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panelHead">
          <h2>Appearance</h2>
          <div className="pageSub">Theme saved per user.</div>
        </div>

        <div className="quickRow">
          <button
            className={`pillBtn outline ${themeMode === 'light' ? 'topActive' : ''}`}
            type="button"
            onClick={() => applyTheme('light')}
          >
            Light
          </button>
          <button
            className={`pillBtn outline ${themeMode === 'dark' ? 'topActive' : ''}`}
            type="button"
            onClick={() => applyTheme('dark')}
          >
            Dark
          </button>
        </div>
      </div>
    </div>
  )
}

