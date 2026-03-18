import { useState } from 'react'
import { useAuth } from '../app/auth/useAuth.js'
import { useDashboardData } from '../app/dashboard/useDashboardData.js'

export function TasksPage() {
  const { user } = useAuth()
  const { state, actions } = useDashboardData(user.id)
  const [label, setLabel] = useState('')

  const openCount = state.tasks.filter((t) => !t.done).length

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1 className="pageTitle">Tasks</h1>
          <div className="pageSub">{openCount} open tasks · click a task to toggle done</div>
        </div>
      </div>

      <div className="panel">
        <div className="panelHead">
          <h2>Add task</h2>
          <button
            className="ghostBtn"
            type="button"
            onClick={() => {
              actions.addTask(label)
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
            placeholder="e.g. Follow up with warm leads"
          />
          <button className="pillBtn outline" type="button" onClick={() => actions.addTask('Review pipeline')}>
            + Review
          </button>
          <button className="pillBtn outline" type="button" onClick={() => actions.addTask('Send proposals')}>
            + Proposals
          </button>
        </div>

        <div className="miniList">
          {state.tasks.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`miniItem miniItemBtn ${t.done ? 'done' : ''}`}
              onClick={() => actions.toggleTask(t.id)}
            >
              <div className="miniItemMain">
                <span className="checkDot" aria-hidden="true">
                  {t.done ? '✓' : '○'}
                </span>
                {t.label}
              </div>
              <div className="miniItemMeta">
                {t.done ? 'Done' : 'Open'} · {new Date(t.createdAt).toLocaleString()}
              </div>
            </button>
          ))}
          {state.tasks.length === 0 ? <div className="miniEmpty">No tasks yet. Add one above.</div> : null}
        </div>
      </div>
    </div>
  )
}

