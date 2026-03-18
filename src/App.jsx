import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ProtectedRoute } from './app/auth/ProtectedRoute.jsx'
import { useAuth } from './app/auth/useAuth.js'
import { AppShell } from './layout/AppShell.jsx'
import { Dashboard } from './pages/Dashboard.jsx'
import { Login } from './pages/Login.jsx'
import { Signup } from './pages/Signup.jsx'
import { VerifyEmail } from './pages/VerifyEmail.jsx'
import { ContactsPage } from './pages/Contacts.jsx'
import { ActivitiesPage } from './pages/Activities.jsx'
import { TasksPage } from './pages/Tasks.jsx'
import { NetworkingPage } from './pages/Networking.jsx'
import { CommunityPage } from './pages/Community.jsx'
import { ToolsAiOutreachPage } from './pages/ToolsAiOutreach.jsx'
import { ToolsLeaderboardPage } from './pages/ToolsLeaderboard.jsx'
import { ToolsResourcesPage } from './pages/ToolsResources.jsx'
import { SettingsPage } from './pages/Settings.jsx'
import { AdminUsersPage } from './pages/AdminUsers.jsx'
import { FeaturesPage } from './pages/Features.jsx'
import { AboutPage } from './pages/About.jsx'
import { PricingPage } from './pages/Pricing.jsx'
import { HelpPage } from './pages/Help.jsx'
import { ContactPage } from './pages/Contact.jsx'

function App() {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  useEffect(() => {
    const slug = String(location.pathname || '/')
      .replace(/^\/+/, '')
      .replaceAll('/', '-')
    const nextClass = `pw-page-${slug || 'home'}`

    const body = document.body
    ;[...body.classList]
      .filter((c) => c.startsWith('pw-page-'))
      .forEach((c) => body.classList.remove(c))
    body.classList.add(nextClass)
  }, [location.pathname])

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/networking" element={<NetworkingPage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/tools/ai-outreach" element={<ToolsAiOutreachPage />} />
        <Route path="/tools/leaderboard" element={<ToolsLeaderboardPage />} />
        <Route path="/tools/resources" element={<ToolsResourcesPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/admin/users" element={<AdminUsersPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
