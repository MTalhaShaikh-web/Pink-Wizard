import { useState } from 'react'
import { useAuth } from '../app/auth/useAuth.js'
import { useDashboardData } from '../app/dashboard/useDashboardData.js'

export function NetworkingPage() {
  const { user } = useAuth()
  const { state, actions } = useDashboardData(user.id)
  const [note, setNote] = useState('')

  const items = state.activities.filter((a) => a.label.toLowerCase().includes('network'))

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1 className="pageTitle">Networking</h1>
          <div className="pageSub">Add networking notes (stored as activities).</div>
        </div>
      </div>

      <div className="panel">
        <div className="panelHead">
          <h2>Add networking note</h2>
          <button
            className="ghostBtn"
            type="button"
            onClick={() => {
              actions.addActivity(`Networking: ${note}`)
              setNote('')
            }}
          >
            Add
          </button>
        </div>
        <div className="quickRow">
          <input
            className="miniInput"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Met Alex at meetup"
          />
          <button className="pillBtn outline" type="button" onClick={() => actions.addActivity('Networking: Joined local meetup')}>
            + Meetup
          </button>
          <button className="pillBtn outline" type="button" onClick={() => actions.addActivity('Networking: Sent LinkedIn connection requests')}>
            + LinkedIn
          </button>
        </div>

        <div className="miniList">
          {items.map((a) => (
            <div key={a.id} className="miniItem">
              <div className="miniItemMain">{a.label}</div>
              <div className="miniItemMeta">{new Date(a.createdAt).toLocaleString()}</div>
            </div>
          ))}
          {items.length === 0 ? <div className="miniEmpty">No networking notes yet.</div> : null}
        </div>
      </div>
    </div>
  )
}

