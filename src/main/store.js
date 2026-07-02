import Store from 'electron-store'

const schema = {
  todayTodo: {
    type: 'array',
    default: []
  },
  notes: {
    type: 'string',
    default: ''
  },
  plannedTomorrow: {
    type: 'array',
    default: []
  },
  pendingWork: {
    type: 'array',
    default: []
  },
  completedHistory: {
    type: 'array',
    default: []
  },
  settings: {
    type: 'object',
    default: {
      theme: 'lavender',
      notificationIntervalMinutes: 60,
      dndStart: '22:00',
      dndEnd: '07:00',
      position: { corner: 'top-right', x: null, y: null },
      alwaysOnTop: true,
      autoLaunch: true,
      soundEnabled: true,
      lastResetDate: new Date().toISOString()
    }
  }
}

export const store = new Store({ schema })
