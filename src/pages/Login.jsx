import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../app/auth/useAuth.js'

export function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const redirectTo = useMemo(() => location.state?.from || '/dashboard', [location])

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const res = await login({ email, password })
      if (!res.ok) {
        setError(res.error || 'Login failed')
        return
      }
      navigate(redirectTo, { replace: true })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="authPage">
      <div className="authCard">
        <div className="brandRow">
          <div className="brandMark" aria-hidden="true">
            ★
          </div>
          <div>
            <div className="brandName">PinkWizard</div>
            <div className="brandSub">Welcome back</div>
          </div>
        </div>

        <h1 className="authTitle">Log in</h1>

        <form className="authForm" onSubmit={onSubmit}>
          <label className="field">
            <span>Email</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              required
            />
          </label>

          {error ? <div className="errorBox">{error}</div> : null}

          <button className="primaryBtn" disabled={busy} type="submit">
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <div className="authFooter">
          Don’t have an account? <Link to="/signup">Create one</Link>
        </div>
      </div>
    </div>
  )
}

