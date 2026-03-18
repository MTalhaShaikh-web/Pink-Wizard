import { useState } from 'react'
import { useAuth } from '../app/auth/useAuth.js'
import { useDashboardData } from '../app/dashboard/useDashboardData.js'

export function ActivitiesPage() {
  const { user } = useAuth()
  const { state, actions } = useDashboardData(user.id)
  const [label, setLabel] = useState('')

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1 className="pageTitle">Activities</h1>
          <div className="pageSub">Track outreach, meetings, and actions. Saved per user.</div>
        </div>
      </div>

      <div className="panel">
        <div className="panelHead">
          <h2>Add activity</h2>
          <button
            className="ghostBtn"
            type="button"
            onClick={() => {
              actions.addActivity(label)
              setLabel('')
            }}
          >
            Add
          </button>
        </div>

        <div className="quickRow">
          <input
            className="miniInput"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="e.g. Sent 20 emails"
          />
          <button className="pillBtn outline" type="button" onClick={() => actions.addActivity('Sent outreach emails')}>
            + Outreach
          </button>
          <button className="pillBtn outline" type="button" onClick={() => actions.addActivity('Followed up with warm leads')}>
            + Follow up
          </button>
          <button className="pillBtn outline" type="button" onClick={() => actions.addActivity('Booked a meeting')}>
            + Meeting
          </button>
        </div>

        <div className="miniList">
          {state.activities.map((a) => (
            <div key={a.id} className="miniItem">
              <div className="miniItemMain">{a.label}</div>
              <div className="miniItemMeta">{new Date(a.createdAt).toLocaleString()}</div>
            </div>
          ))}
          {state.activities.length === 0 ? (
            <div className="miniEmpty">No activities yet. Add one above.</div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

