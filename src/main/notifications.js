import { Notification } from 'electron'
import { store } from './store.js'

let notificationTimer = null

export function setupNotifications(mainWindow) {
  startNotificationLoop(mainWindow)
}

function startNotificationLoop(mainWindow) {
  if (notificationTimer) clearInterval(notificationTimer)

  const intervalMinutes = store.get('settings.notificationIntervalMinutes') || 60
  
  notificationTimer = setInterval(() => {
    checkAndNotify(mainWindow)
  }, intervalMinutes * 60 * 1000)
}

function checkAndNotify(mainWindow) {
  const pendingWork = store.get('pendingWork') || []
  const activePending = pendingWork.filter(item => !item.checked)

  if (activePending.length === 0) return

  const dndStart = store.get('settings.dndStart') || '22:00'
  const dndEnd = store.get('settings.dndEnd') || '07:00'
  
  if (isDndActive(dndStart, dndEnd)) return

  const soundEnabled = store.get('settings.soundEnabled') !== false

  const notification = new Notification({
    title: 'LavenderNotes',
    body: `You have ${activePending.length} pending task(s) from earlier. Tap to view.`,
    silent: !soundEnabled
  })

  notification.on('click', () => {
    mainWindow.show()
    mainWindow.focus()
    // Tell renderer to switch to pending tab
    mainWindow.webContents.send('switch-to-pending')
  })

  notification.show()
}

function isDndActive(startStr, endStr) {
  const now = new Date()
  const currentMinutes = now.getHours() * 60 + now.getMinutes()

  const [startH, startM] = startStr.split(':').map(Number)
  const [endH, endM] = endStr.split(':').map(Number)

  const startMinutes = startH * 60 + startM
  const endMinutes = endH * 60 + endM

  if (startMinutes < endMinutes) {
    return currentMinutes >= startMinutes && currentMinutes <= endMinutes
  } else {
    // Crosses midnight
    return currentMinutes >= startMinutes || currentMinutes <= endMinutes
  }
}
