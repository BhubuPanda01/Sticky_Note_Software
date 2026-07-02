import React from 'react'
import { Pin, PinOff, X, Minus } from 'lucide-react'

export function TitleBar({ alwaysOnTop, onToggleAlwaysOnTop }) {
  return (
    <div className="flex items-center justify-between px-3 py-2 bg-[var(--color-primary-bg)] border-b border-[var(--color-border-divider)] select-none" style={{ WebkitAppRegion: 'drag' }}>
      <div className="flex items-center space-x-2 text-[var(--color-accent-dark)] font-semibold text-sm">
        <span>LavenderNotes</span>
      </div>
      <div className="flex items-center space-x-1" style={{ WebkitAppRegion: 'no-drag' }}>
        <button 
          onClick={onToggleAlwaysOnTop} 
          className="p-1 rounded-md hover:bg-[var(--color-secondary-bg)] text-[var(--color-accent-dark)] transition-colors cursor-pointer"
          title={alwaysOnTop ? "Unpin from top" : "Pin to top"}
        >
          {alwaysOnTop ? <Pin size={16} /> : <PinOff size={16} />}
        </button>
        <button 
          onClick={() => window.api.minimizeWindow()} 
          className="p-1 rounded-md hover:bg-[var(--color-secondary-bg)] text-[var(--color-accent-dark)] transition-colors cursor-pointer"
        >
          <Minus size={16} />
        </button>
        <button 
          onClick={() => window.api.closeWindow()} 
          className="p-1 rounded-md hover:bg-red-100 text-red-500 transition-colors cursor-pointer"
          title="Minimize to Tray"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}
