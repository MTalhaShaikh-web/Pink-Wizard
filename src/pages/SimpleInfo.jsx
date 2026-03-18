export function SimpleInfo({ title, text }) {
  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1 className="pageTitle">{title}</h1>
          <div className="pageSub">{text}</div>
        </div>
      </div>

      <div className="panel">
        <div className="miniEmpty">
          This page is ready—hook it to your backend/API whenever you want.
        </div>
      </div>
    </div>
  )
}

