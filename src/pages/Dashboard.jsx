import { useState } from 'react'
import { useAuth } from '../app/auth/useAuth.js'
import { useDashboardData } from '../app/dashboard/useDashboardData.js'

function StatCard({ tone, title, value, subtitle }) {
  return (
    <div className={`statCard tone-${tone}`}>
      <div className="statTitle">{title}</div>
      <div className="statValue">{value}</div>
      {subtitle ? <div className="statSubtitle">{subtitle}</div> : null}
    </div>
  )
}

export function Dashboard() {
  const { user } = useAuth()
  const { state, derived, actions } = useDashboardData(user.id)

  const [newTask, setNewTask] = useState('')
  const [newActivity, setNewActivity] = useState('')
  const [businessName, setBusinessName] = useState(state.profile.businessName || '')

  return (
    <>
      <div className="banner warn">
            <div className="bannerTitle">You’re in read-only mode.</div>
            <div className="bannerText">
                This is a demo UI. Your data is saved locally per user.
            </div>
            <div className="bannerActions">
              <button className="pillBtn" type="button">
                Start Free Trial
              </button>
              <button className="pillBtn outline" type="button">
                Subscribe $9/mo
              </button>
            </div>
      </div>

            {!state.profile.completed ? (
              <div className="banner pink">
                <div>
                  <div className="bannerTitle">Let’s set up your business profile first</div>
                  <div className="bannerText">
                    Add your business name to unlock more personalized insights.
                  </div>
                </div>
                <div className="bannerActions">
                  <input
                    className="miniInput"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Business name"
                  />
                  <button
                    className="pillBtn"
                    type="button"
                    onClick={() => actions.completeProfile(businessName)}
                  >
                    Set Up Profile →
                  </button>
                </div>
              </div>
            ) : (
              <div className="banner pink">
                <div>
                  <div className="bannerTitle">
                    Business profile: {state.profile.businessName || '—'}
                  </div>
                  <div className="bannerText">Nice. You can start adding leads, activities and tasks.</div>
                </div>
                <div className="bannerActions">
                  <button className="pillBtn outline" type="button" onClick={() => actions.addLead('cold')}>
                    + Cold lead
                  </button>
                  <button className="pillBtn outline" type="button" onClick={() => actions.addLead('warm')}>
                    + Warm lead
                  </button>
                  <button className="pillBtn outline" type="button" onClick={() => actions.addLead('hot')}>
                    + Hot lead
                  </button>
                </div>
              </div>
            )}

          <div className="grid2">
            <section className="panel">
              <div className="panelHead">
                <h2>Points Summary</h2>
                <button className="ghostBtn" type="button">
                  Details
                </button>
              </div>

              <div className="statsRow">
                <StatCard
                  tone="amber"
                  title="Points"
                  value={derived.points}
                  subtitle="Updates automatically from your activity"
                />
                <StatCard
                  tone="teal"
                  title="Activities"
                  value={derived.activities}
                  subtitle="Add a few and watch the points move"
                />
                <StatCard
                  tone="navy"
                  title="Tasks"
                  value={derived.tasks}
                  subtitle="Open tasks remaining"
                />
              </div>
            </section>

            <section className="panel" id="pipelinePanel">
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
          </div>

          <div className="grid2" style={{ marginTop: 12 }}>
            <section className="panel" id="activitiesPanel">
              <div className="panelHead">
                <h2>Quick Activities</h2>
                <button
                  className="ghostBtn"
                  type="button"
                  onClick={() => {
                    actions.addActivity(newActivity)
                    setNewActivity('')
                  }}
                >
                  Add
                </button>
              </div>

              <div className="quickRow">
                <input
                  className="miniInput"
                  value={newActivity}
                  onChange={(e) => setNewActivity(e.target.value)}
                  placeholder="e.g. Called 3 leads"
                />
                <button
                  className="pillBtn outline"
                  type="button"
                  onClick={() => actions.addActivity('Sent outreach emails')}
                >
                  + Outreach
                </button>
                <button
                  className="pillBtn outline"
                  type="button"
                  onClick={() => actions.addActivity('Booked a meeting')}
                >
                  + Meeting
                </button>
              </div>

              <div className="miniList">
                {state.activities.slice(0, 6).map((a) => (
                  <div key={a.id} className="miniItem">
                    <div className="miniItemMain">{a.label}</div>
                    <div className="miniItemMeta">
                      {new Date(a.createdAt).toLocaleString()}
                    </div>
                  </div>
                ))}
                {state.activities.length === 0 ? (
                  <div className="miniEmpty">No activities yet. Add one above.</div>
                ) : null}
              </div>
            </section>

            <section className="panel" id="tasksPanel">
              <div className="panelHead">
                <h2>Tasks</h2>
                <button
                  className="ghostBtn"
                  type="button"
                  onClick={() => {
                    actions.addTask(newTask)
                    setNewTask('')
                  }}
                >
                  Add
                </button>
              </div>
              <div className="quickRow">
                <input
                  className="miniInput"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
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
                {state.tasks.slice(0, 8).map((t) => (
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
                      {t.done ? 'Done' : 'Open'} · {new Date(t.createdAt).toLocaleDateString()}
                    </div>
                  </button>
                ))}
                {state.tasks.length === 0 ? (
                  <div className="miniEmpty">No tasks yet. Add one above.</div>
                ) : null}
              </div>
            </section>
          </div>
    </>
  )
}

