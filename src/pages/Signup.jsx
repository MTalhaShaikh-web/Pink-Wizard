import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../app/auth/useAuth.js'

export function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const res = await signup({ name, email, password })
      if (!res.ok) {
        setError(res.error || 'Sign up failed')
        return
      }
      navigate('/dashboard', { replace: true })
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
            <div className="brandSub">Create your account</div>
          </div>
        </div>

        <h1 className="authTitle">Sign up</h1>

        <form className="authForm" onSubmit={onSubmit}>
          <label className="field">
            <span>Name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              autoComplete="name"
              placeholder="John Doe"
              required
            />
          </label>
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
              autoComplete="new-password"
              placeholder="At least 6 characters"
              minLength={6}
              required
            />
          </label>

          {error ? <div className="errorBox">{error}</div> : null}

          <button className="primaryBtn" disabled={busy} type="submit">
            {busy ? 'Creating…' : 'Create account'}
          </button>
        </form>

        <div className="authFooter">
          Already have an account? <Link to="/login">Log in</Link>
        </div>
      </div>
    </div>
  )
}

