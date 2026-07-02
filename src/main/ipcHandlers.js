import { ipcMain } from 'electron'
import { store } from './store.js'

export function setupIpcHandlers(mainWindow) {
  // Store IPC
  ipcMain.handle('store-get', (_, key) => {
    return store.get(key)
  })

  ipcMain.handle('store-set', (_, key, value) => {
    store.set(key, value)
  })

  // Window controls
  ipcMain.on('window-minimize', () => {
    mainWindow.minimize()
  })

  ipcMain.on('window-close', () => {
    // Hide to tray instead of closing completely
    mainWindow.hide()
  })

  ipcMain.on('window-set-always-on-top', (_, isAlwaysOnTop) => {
    mainWindow.setAlwaysOnTop(isAlwaysOnTop)
    store.set('settings.alwaysOnTop', isAlwaysOnTop)
  })
}
