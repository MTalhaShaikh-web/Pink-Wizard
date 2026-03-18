import { useEffect, useMemo, useState } from 'react'
import * as authApi from './authApi.js'
import { AuthContext } from './AuthContext.js'

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => authApi.getInitialSession())

  useEffect(() => {
    function onStorage(e) {
      if (!e?.key) return
      if (e.key.includes('pw_session_v1')) {
        setSession(authApi.getInitialSession())
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const value = useMemo(() => {
    const user = session?.user ?? null
    return {
      session,
      user,
      isAuthenticated: Boolean(user),
      login: async ({ email, password }) => {
        const res = authApi.login({ email, password })
        if (res.ok) setSession(res.session)
        return res
      },
      signup: async ({ name, email, password }) => {
        const res = authApi.signup({ name, email, password })
        if (res.ok) setSession(res.session)
        return res
      },
      requestSignup: async ({ name, email, password }) => {
        return authApi.requestSignup({ name, email, password })
      },
      verifyEmail: async ({ pendingId, code }) => {
        const res = authApi.verifyEmail({ pendingId, code })
        if (res.ok) setSession(res.session)
        return res
      },
      resendVerification: async (pendingId) => {
        return authApi.resendVerification(pendingId)
      },
      logout: () => {
        authApi.logout()
        setSession(null)
      },
    }
  }, [session])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

