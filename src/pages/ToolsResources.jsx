import { useMemo } from 'react'

export function ToolsResourcesPage() {
  const resources = useMemo(
    () => [
      { title: 'Cold email checklist', type: 'PDF', status: 'Saved' },
      { title: 'Pipeline templates', type: 'Template', status: 'Saved' },
      { title: 'Meeting script', type: 'Doc', status: 'Saved' },
      { title: 'Objection handling', type: 'Doc', status: 'Saved' },
    ],
    [],
  )

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1 className="pageTitle">Resources</h1>
          <div className="pageSub">Config-driven list (easy to replace with API later).</div>
        </div>
      </div>

      <div className="panel">
        <div className="panelHead">
          <h2>Library</h2>
        </div>
        <div className="miniList">
          {resources.map((r) => (
            <div key={r.title} className="miniItem">
              <div className="miniItemMain">{r.title}</div>
              <div className="miniItemMeta">
                {r.type} · {r.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

