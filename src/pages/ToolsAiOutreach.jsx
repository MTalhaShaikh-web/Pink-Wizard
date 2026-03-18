import { useState } from 'react'
import { useAuth } from '../app/auth/useAuth.js'
import { useDashboardData } from '../app/dashboard/useDashboardData.js'

export function ToolsAiOutreachPage() {
  const { user } = useAuth()
  const { state, actions } = useDashboardData(user.id)
  const [campaign, setCampaign] = useState('')

  const campaigns = state.tasks.filter((t) => t.label.toLowerCase().startsWith('campaign:'))

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1 className="pageTitle">AI Outreach</h1>
          <div className="pageSub">Create “campaigns” (saved as tasks) and track progress.</div>
        </div>
      </div>

      <div className="panel">
        <div className="panelHead">
          <h2>New campaign</h2>
          <button
            className="ghostBtn"
            type="button"
            onClick={() => {
              actions.addTask(`Campaign: ${campaign}`)
              setCampaign('')
            }}
          >
            Create
          </button>
        </div>
        <div className="quickRow">
          <input
            className="miniInput"
            value={campaign}
            onChange={(e) => setCampaign(e.target.value)}
            placeholder="e.g. SaaS founders outreach"
          />
          <button className="pillBtn outline" type="button" onClick={() => actions.addTask('Campaign: Warm leads follow-up')}>
            + Warm follow-up
          </button>
          <button className="pillBtn outline" type="button" onClick={() => actions.addTask('Campaign: Cold email test')}>
            + Cold test
          </button>
        </div>

        <div className="miniList">
          {campaigns.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`miniItem miniItemBtn ${c.done ? 'done' : ''}`}
              onClick={() => actions.toggleTask(c.id)}
            >
              <div className="miniItemMain">
                <span className="checkDot" aria-hidden="true">
                  {c.done ? '✓' : '○'}
                </span>
                {c.label}
              </div>
              <div className="miniItemMeta">{c.done ? 'Completed' : 'Running'}</div>
            </button>
          ))}
          {campaigns.length === 0 ? <div className="miniEmpty">No campaigns yet.</div> : null}
        </div>
      </div>
    </div>
  )
}

