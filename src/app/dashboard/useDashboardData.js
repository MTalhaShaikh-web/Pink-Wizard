import { useEffect, useMemo, useState } from 'react'
import { getDashboard, setDashboard } from './dashboardStore.js'

function computeDerived(state) {
  const activities = state.activities.length
  const tasks = state.tasks.filter((t) => !t.done).length
  const byStage = state.leads.reduce(
    (acc, l) => {
      acc[l.stage] = (acc[l.stage] || 0) + 1
      return acc
    },
    { cold: 0, warm: 0, hot: 0 },
  )

  const points =
    (state.stats?.points || 0) +
    Math.min(10, activities) * 2 +
    Math.min(10, state.tasks.filter((t) => t.done).length) * 1

  return {
    points,
    activities,
    tasks,
    coldLeads: byStage.cold,
    warmLeads: byStage.warm,
    hotLeads: byStage.hot,
  }
}

export function useDashboardData(userId) {
  const [state, setState] = useState(() => getDashboard(userId))

  useEffect(() => {
    setState(getDashboard(userId))
  }, [userId])

  useEffect(() => {
    function onUpdated() {
      setState(getDashboard(userId))
    }
    function onStorage(e) {
      if (e?.key && e.key.includes('pw_dashboard_v1')) onUpdated()
    }
    window.addEventListener('pw_dashboard_updated', onUpdated)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener('pw_dashboard_updated', onUpdated)
      window.removeEventListener('storage', onStorage)
    }
  }, [userId])

  const derived = useMemo(() => computeDerived(state), [state])

  function update(mutator) {
    const next = mutator(structuredClone(state))
    setDashboard(userId, next)
    setState(next)
  }

  const actions = useMemo(
    () => ({
      addLead: (stage) =>
        update((s) => {
          s.leads.unshift({
            id: crypto.randomUUID(),
            stage,
            createdAt: new Date().toISOString(),
          })
          return s
        }),
      addActivity: (label) =>
        update((s) => {
          s.activities.unshift({
            id: crypto.randomUUID(),
            label: String(label || '').trim() || 'Activity',
            createdAt: new Date().toISOString(),
          })
          return s
        }),
      addTask: (label) =>
        update((s) => {
          s.tasks.unshift({
            id: crypto.randomUUID(),
            label: String(label || '').trim() || 'Task',
            done: false,
            createdAt: new Date().toISOString(),
          })
          return s
        }),
      toggleTask: (id) =>
        update((s) => {
          const t = s.tasks.find((x) => x.id === id)
          if (t) t.done = !t.done
          return s
        }),
      completeProfile: (businessName) =>
        update((s) => {
          s.profile.businessName = String(businessName || '').trim()
          s.profile.completed = true
          return s
        }),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state, userId],
  )

  return { state, derived, actions }
}

