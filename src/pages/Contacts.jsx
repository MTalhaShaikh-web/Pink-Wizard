import { useMemo, useState } from 'react'
import { useAuth } from '../app/auth/useAuth.js'
import { useDashboardData } from '../app/dashboard/useDashboardData.js'

function stageLabel(stage) {
  if (stage === 'cold') return 'Cold'
  if (stage === 'warm') return 'Warm'
  return 'Hot'
}

export function ContactsPage() {
  const { user } = useAuth()
  const { state, derived, actions } = useDashboardData(user.id)
  const [stage, setStage] = useState('cold')

  const recent = useMemo(() => state.leads.slice(0, 12), [state.leads])

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1 className="pageTitle">Contacts</h1>
          <div className="pageSub">Simple lead pipeline (cold/warm/hot) · persisted per user</div>
        </div>
      </div>

      <div className="grid2">
        <section className="panel">
          <div className="panelHead">
            <h2>Pipeline Health</h2>
          </div>
          <div className="pipeline">
            <div className="pipeItem tone-teal">
              <div>Cold Leads</div>
              <div className="pipeCount">{derived.coldLeads}</div>
            </div>
            <div className="pipeItem tone-amber">
              <div>Warm Leads</div>
              <div className="pipeCount">{derived.warmLeads}</div>
            </div>
            <div className="pipeItem tone-pink">
              <div>Hot Leads</div>
              <div className="pipeCount">{derived.hotLeads}</div>
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panelHead">
            <h2>Add lead</h2>
            <button className="ghostBtn" type="button" onClick={() => actions.addLead(stage)}>
              Add
            </button>
          </div>

          <div className="quickRow">
            <select className="miniSelect" value={stage} onChange={(e) => setStage(e.target.value)}>
              <option value="cold">Cold</option>
              <option value="warm">Warm</option>
              <option value="hot">Hot</option>
            </select>
            <button className="pillBtn outline" type="button" onClick={() => actions.addLead('cold')}>
              + Cold
            </button>
            <button className="pillBtn outline" type="button" onClick={() => actions.addLead('warm')}>
              + Warm
            </button>
            <button className="pillBtn outline" type="button" onClick={() => actions.addLead('hot')}>
              + Hot
            </button>
          </div>

          <div className="miniList">
            {recent.map((l) => (
              <div key={l.id} className="miniItem">
                <div className="miniItemMain">{stageLabel(l.stage)} lead</div>
                <div className="miniItemMeta">{new Date(l.createdAt).toLocaleString()}</div>
              </div>
            ))}
            {state.leads.length === 0 ? <div className="miniEmpty">No leads yet.</div> : null}
          </div>
        </section>
      </div>
    </div>
  )
}

