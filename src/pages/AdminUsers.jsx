import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../app/auth/useAuth.js'
import { readUsers } from '../app/auth/storage.js'
import { deleteUser, updateUser } from '../app/auth/authApi.js'

export function AdminUsersPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [users, setUsers] = useState(() => readUsers())
  const [query, setQuery] = useState('')
  const [scope, setScope] = useState('all') // all | me
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  useEffect(() => {
    function refresh() {
      setUsers(readUsers())
    }
    function onStorage(e) {
      if (e?.key && e.key.includes('pw_users_v1')) refresh()
    }
    window.addEventListener('pw_users_updated', refresh)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener('pw_users_updated', refresh)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return users
      .filter((u) => (scope === 'me' ? u.id === user.id : true))
      .filter((u) => {
        if (!q) return true
        return (
          String(u.name || '').toLowerCase().includes(q) ||
          String(u.email || '').toLowerCase().includes(q)
        )
      })
  }, [query, scope, users, user.id])

  function startEdit(u) {
    setError('')
    setEditingId(u.id)
    setForm({ name: u.name || '', email: u.email || '', password: '' })
  }

  function stopEdit() {
    setEditingId(null)
    setForm({ name: '', email: '', password: '' })
    setError('')
  }

  async function onSave() {
    setError('')
    const res = updateUser({
      id: editingId,
      name: form.name,
      email: form.email,
      password: form.password ? form.password : undefined,
    })
    if (!res.ok) {
      setError(res.error || 'Update failed')
      return
    }
    stopEdit()
    setUsers(readUsers())
  }

  async function onDelete(id) {
    setError('')
    const ok = window.confirm('Delete this user? This cannot be undone.')
    if (!ok) return
    const res = deleteUser(id)
    if (!res.ok) {
      setError(res.error || 'Delete failed')
      return
    }
    setUsers(readUsers())
    if (id === user.id) {
      navigate('/login', { replace: true })
    }
  }

  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1 className="pageTitle">Users</h1>
          <div className="pageSub">
            Edit, delete, search and filter users (saved in localStorage).
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panelHead">
          <h2>All users</h2>
          <div className="quickRow" style={{ margin: 0 }}>
            <select
              className="miniSelect"
              value={scope}
              onChange={(e) => setScope(e.target.value)}
            >
              <option value="all">All</option>
              <option value="me">Only me</option>
            </select>
            <input
              className="miniInput"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or email…"
            />
          </div>
        </div>

        {error ? <div className="errorBox">{error}</div> : null}

        <div className="miniList">
          {filtered.map((u) => {
            const isMe = u.id === user.id
            const isEditing = editingId === u.id
            return (
              <div
                key={u.id}
                className={`miniItem ${isMe ? 'miniHighlight' : ''}`}
                style={{ gap: 10 }}
              >
                <div className="userRow">
                  <div>
                    <div className="miniItemMain">{u.name || u.email}</div>
                    <div className="miniItemMeta">{u.email}</div>
                  </div>

                  <div className="rowActions">
                    {isEditing ? (
                      <>
                        <button className="ghostBtn" type="button" onClick={onSave}>
                          Save
                        </button>
                        <button className="ghostBtn" type="button" onClick={stopEdit}>
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button className="ghostBtn" type="button" onClick={() => startEdit(u)}>
                          Edit
                        </button>
                        <button className="ghostBtn danger" type="button" onClick={() => onDelete(u.id)}>
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {isEditing ? (
                  <div className="editGrid">
                    <label className="editField">
                      <span>Name</span>
                      <input
                        className="miniInput"
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        placeholder="Name"
                      />
                    </label>
                    <label className="editField">
                      <span>Email</span>
                      <input
                        className="miniInput"
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        placeholder="Email"
                      />
                    </label>
                    <label className="editField">
                      <span>New password (optional)</span>
                      <input
                        className="miniInput"
                        value={form.password}
                        onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                        placeholder="Leave empty to keep current"
                      />
                    </label>
                  </div>
                ) : null}
              </div>
            )
          })}
          {filtered.length === 0 ? (
            <div className="miniEmpty">No users match your search/filter.</div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

