import { useEffect, useMemo, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { SIDE_SECTIONS, TOP_LINKS } from '../app/nav/navConfig.js'
import { useAuth } from '../app/auth/useAuth.js'
import { getTheme } from '../app/settings/themeStore.js'

function SideItem({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `sideItem ${isActive ? 'active' : ''}`}
    >
      <span className="sideIcon" aria-hidden="true">
        {icon}
      </span>
      {label}
    </NavLink>
  )
}

export function AppShell() {
  const { user, logout } = useAuth()
  const location = useLocation()

  const theme = useMemo(() => getTheme(user?.id), [user?.id])
  const [activeTheme, setActiveTheme] = useState(theme)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    setActiveTheme(theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeTheme)
  }, [activeTheme])

  useEffect(() => {
    function onThemeUpdated() {
      setActiveTheme(getTheme(user?.id))
    }
    window.addEventListener('pw_theme_updated', onThemeUpdated)
    return () => window.removeEventListener('pw_theme_updated', onThemeUpdated)
  }, [user?.id])

  useEffect(() => {
    // Close drawer on navigation (mobile).
    setSidebarOpen(false)
  }, [location.pathname])

  return (
    <div className="dashShell">
      <div
        className={`sidebarOverlay ${sidebarOpen ? 'show' : ''}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      <aside className={`sidebar ${sidebarOpen ? 'sidebarOpen' : ''}`}>
        <div className="sidebarBrand">
          <span className="brandMark" aria-hidden="true">
            ★
          </span>
          <span className="brandName">PinkWizard</span>
        </div>

        {SIDE_SECTIONS.map((section) => (
          <div key={section.label}>
            <div className="sideSectionLabel">{section.label}</div>
            <nav className="sideNav">
              {section.items.map((item) => (
                <SideItem key={item.to} to={item.to} icon={item.icon} label={item.label} />
              ))}
            </nav>
          </div>
        ))}
      </aside>

      <div className="main">
        <header className="topbar">
          <button
            className="hamburgerBtn"
            type="button"
            aria-label="Open menu"
            aria-expanded={sidebarOpen}
            onClick={() => setSidebarOpen((v) => !v)}
          >
            ☰
          </button>

          <div className="searchWrap">
            <input className="searchInput" placeholder="Search" />
            <span className="searchKbd" aria-hidden="true">
              ⌘ K
            </span>
          </div>

          <nav className="topLinks" aria-label="Top navigation">
            {TOP_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) => (isActive ? 'topActive' : undefined)}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="userChip">
            <div className="avatar" aria-hidden="true">
              {String(user?.name || 'U')
                .trim()
                .slice(0, 1)
                .toUpperCase()}
            </div>
            <div className="userMeta">
              <div className="userName">{user?.name || 'User'}</div>
              <div className="userRole">User</div>
            </div>
            <button className="ghostBtn" type="button" onClick={logout}>
              Log out
            </button>
          </div>
        </header>

        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

