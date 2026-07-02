import React from 'react'
import { CheckSquare, Edit3, Calendar, Bell } from 'lucide-react'

const tabs = [
  { id: 'today', icon: CheckSquare, label: 'Today' },
  { id: 'notes', icon: Edit3, label: 'Notes' },
  { id: 'tomorrow', icon: Calendar, label: 'Tomorrow' },
  { id: 'pending', icon: Bell, label: 'Pending' },
]

export function TabNav({ activeTab, onTabChange, pendingCount }) {
  return (
    <div className="flex bg-[var(--color-primary-bg)] border-b border-[var(--color-border-divider)] p-2 gap-1 justify-between">
      {tabs.map(tab => {
        const Icon = tab.icon
        const isActive = activeTab === tab.id
        const isPending = tab.id === 'pending'
        
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`relative flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all cursor-pointer ${
              isActive 
                ? 'bg-[var(--color-accent-primary)] text-white shadow-md' 
                : 'text-[var(--color-text-muted)] hover:bg-[var(--color-secondary-bg)] hover:text-[var(--color-accent-dark)]'
            }`}
            title={tab.label}
          >
            <Icon size={18} className="mb-1" />
            <span className="text-[10px] font-semibold tracking-wide uppercase">{tab.label}</span>
            
            {isPending && pendingCount > 0 && (
              <span className="absolute top-1 right-2 w-2.5 h-2.5 bg-red-400 rounded-full animate-pulse border-2 border-white shadow-sm" />
            )}
          </button>
        )
      })}
    </div>
  )
}
