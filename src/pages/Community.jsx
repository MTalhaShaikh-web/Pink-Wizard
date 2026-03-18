import { useState } from 'react'
import { useAuth } from '../app/auth/useAuth.js'
import { useDashboardData } from '../app/dashboard/useDashboardData.js'

export function CommunityPage() {
  const { user } = useAuth()
  const { state, actions } = useDashboardData(user.id)
  const [post, setPost] = useState('')

  const communityPosts = state.activities.filter((a) => a.label.toLowerCase().startsWith('community:'))

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1 className="pageTitle">Community</h1>
          <div className="pageSub">A tiny “feed” backed by your saved activities.</div>
        </div>
      </div>

      <div className="panel">
        <div className="panelHead">
          <h2>Create post</h2>
          <button
            className="ghostBtn"
            type="button"
            onClick={() => {
              actions.addActivity(`Community: ${post}`)
              setPost('')
            }}
          >
            Post
          </button>
        </div>
        <div className="quickRow">
          <input
            className="miniInput"
            value={post}
            onChange={(e) => setPost(e.target.value)}
            placeholder="Share an update…"
          />
          <button className="pillBtn outline" type="button" onClick={() => actions.addActivity('Community: Shared weekly progress')}>
            + Weekly update
          </button>
          <button className="pillBtn outline" type="button" onClick={() => actions.addActivity('Community: Asked for feedback')}>
            + Feedback
          </button>
        </div>

        <div className="miniList">
          {communityPosts.map((a) => (
            <div key={a.id} className="miniItem">
              <div className="miniItemMain">{a.label}</div>
              <div className="miniItemMeta">{new Date(a.createdAt).toLocaleString()}</div>
            </div>
          ))}
          {communityPosts.length === 0 ? <div className="miniEmpty">No posts yet.</div> : null}
        </div>
      </div>
    </div>
  )
}

