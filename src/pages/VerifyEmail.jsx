import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../app/auth/useAuth.js'

export function VerifyEmail() {
  const { verifyEmail, resendVerification } = useAuth()
  const [params] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()

  const pendingId = params.get('pendingId') || ''
  const email = useMemo(() => location.state?.email || '', [location.state])
  const signupDraft = useMemo(() => location.state?.signupDraft || null, [location.state])

  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [resendBusy, setResendBusy] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const res = await verifyEmail({ pendingId, code, signupDraft })
      if (!res.ok) {
        setError(res.error || 'Verification failed')
        return
      }
      navigate('/dashboard', { replace: true })
    } finally {
      setBusy(false)
    }
  }

  async function onResend() {
    setError('')
    setResendBusy(true)
    try {
      const res = await resendVerification(pendingId)
      if (!res.ok) {
        setError(res.error || 'Resend failed')
        return
      }
    } finally {
      setResendBusy(false)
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
            <div className="brandSub">Verify your email</div>
          </div>
        </div>

        <h1 className="authTitle">Email verification</h1>
        <div className="pageSub" style={{ marginBottom: 10 }}>
          We sent a 6‑digit code to <b>{email || 'your email'}</b>.
        </div>

        <form className="authForm" onSubmit={onSubmit}>
          <label className="field">
            <span>Verification code</span>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              inputMode="numeric"
              placeholder="123456"
              autoComplete="one-time-code"
              required
            />
          </label>

          {error ? <div className="errorBox">{error}</div> : null}

          <button className="primaryBtn" disabled={busy || !pendingId} type="submit">
            {busy ? 'Verifying…' : 'Verify'}
          </button>
        </form>

        <div className="quickRow" style={{ marginTop: 10 }}>
          <button className="ghostBtn" type="button" disabled={resendBusy || !pendingId} onClick={onResend}>
            {resendBusy ? 'Resending…' : 'Resend code'}
          </button>
          <Link className="ghostBtn" to="/signup">
            Start over
          </Link>
        </div>
      </div>
    </div>
  )
}

