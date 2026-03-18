import { useMemo } from 'react'
import { useAuth } from '../app/auth/useAuth.js'
import { useDashboardData } from '../app/dashboard/useDashboardData.js'
import { readUsers } from '../app/auth/storage.js'

export function ToolsLeaderboardPage() {
  const { user } = useAuth()
  const { derived } = useDashboardData(user.id)

  const rows = useMemo(() => {
    const users = readUsers()
      .map((u) => ({ id: u.id, name: u.name, email: u.email }))
      .slice(0, 8)

    return users.map((u, idx) => ({
      rank: idx + 1,
      name: u.name || u.email,
      score: u.id === user.id ? derived.points : Math.max(0, 20 - idx * 3),
      me: u.id === user.id,
    }))
  }, [derived.points, user.id])

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1 className="pageTitle">Leaderboard</h1>
          <div className="pageSub">Your score is dynamic from your dashboard activity.</div>
        </div>
      </div>

      <div className="panel">
        <div className="panelHead">
          <h2>Top users</h2>
        </div>

        <div className="miniList">
          {rows.map((r) => (
            <div key={r.rank} className={`miniItem ${r.me ? 'miniHighlight' : ''}`}>
              <div className="miniItemMain">
                #{r.rank} · {r.name}
              </div>
              <div className="miniItemMeta">{r.score} pts</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

