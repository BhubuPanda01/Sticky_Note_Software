import { app, shell, BrowserWindow, screen, Tray, Menu } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import { store } from './store.js'
import { setupIpcHandlers } from './ipcHandlers.js'
import { setupScheduler } from './scheduler.js'
import { setupNotifications } from './notifications.js'

let mainWindow
let tray = null

function createWindow() {
  const alwaysOnTop = store.get('settings.alwaysOnTop') !== false

  mainWindow = new BrowserWindow({
    width: 380,
    height: 600,
    show: false,
    frame: false,
    transparent: true,
    alwaysOnTop: alwaysOnTop,
    autoHideMenuBar: true,
    resizable: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      contextIsolation: true
    }
  })

  positionWindow(mainWindow)

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  // Prevent app from quitting when close button is clicked, hide to tray instead
  mainWindow.on('close', (event) => {
    if (!app.isQuiting) {
      event.preventDefault()
      mainWindow.hide()
    }
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }

  setupIpcHandlers(mainWindow)
  setupNotifications(mainWindow)
}

function positionWindow(window) {
  const primaryDisplay = screen.getPrimaryDisplay()
  const { width } = primaryDisplay.workAreaSize
  
  const margin = 20
  const winBounds = window.getBounds()
  
  window.setBounds({
    x: width - winBounds.width - margin,
    y: margin,
    width: winBounds.width,
    height: winBounds.height
  })
}

function createTray() {
  // Use nativeImage for tray if needed, but icon path should work on windows
  tray = new Tray(icon)
  const contextMenu = Menu.buildFromTemplate([
    { label: 'Open LavenderNotes', click: () => mainWindow.show() },
    { type: 'separator' },
    { label: 'Quit', click: () => { app.isQuiting = true; app.quit() } }
  ])
  tray.setToolTip('LavenderNotes')
  tray.setContextMenu(contextMenu)
  
  tray.on('click', () => {
    mainWindow.show()
  })
}

app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.lavendernotes.app')

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  createWindow()
  createTray()
  setupScheduler()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    if (app.isQuiting) {
      app.quit()
    }
  }
})
