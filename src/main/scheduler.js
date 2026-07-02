import schedule from 'node-schedule'
import { store } from './store.js'

export function setupScheduler() {
  // Run reset logic every midnight
  schedule.scheduleJob('0 0 * * *', () => {
    performMidnightReset()
  })

  // Also check on launch if we missed a reset (e.g. PC was off)
  checkMissedReset()
}

function checkMissedReset() {
  const lastResetDateStr = store.get('settings.lastResetDate')
  if (!lastResetDateStr) return

  const lastResetDate = new Date(lastResetDateStr)
  
  // Set to midnight of the last reset date
  lastResetDate.setHours(0, 0, 0, 0)

  const now = new Date()
  const todayMidnight = new Date(now)
  todayMidnight.setHours(0, 0, 0, 0)

  if (todayMidnight > lastResetDate) {
    performMidnightReset()
  }
}

export function performMidnightReset() {
  const todayTodo = store.get('todayTodo') || []
  const plannedTomorrow = store.get('plannedTomorrow') || []
  const pendingWork = store.get('pendingWork') || []
  const completedHistory = store.get('completedHistory') || []

  const now = new Date().toISOString()
  
  const newCompleted = []
  const newPending = []

  // 1. Process Today's To-Do
  todayTodo.forEach(item => {
    if (item.checked) {
      newCompleted.push({
        id: item.id,
        text: item.text,
        completedOn: now
      })
    } else {
      newPending.push({
        id: item.id,
        text: item.text,
        originDate: item.createdAt || now,
        checked: false
      })
    }
  })

  // 2. Move Planned Tomorrow to Today
  const newToday = plannedTomorrow.map(item => ({
    ...item,
    createdAt: now,
    checked: false
  }))

  // Save everything back
  store.set('completedHistory', [...completedHistory, ...newCompleted])
  store.set('pendingWork', [...pendingWork, ...newPending])
  store.set('todayTodo', newToday)
  store.set('plannedTomorrow', []) // 3. Clear Tomorrow
  store.set('settings.lastResetDate', now)
}
