import React from 'react'
import { ChecklistItem } from './ChecklistItem'
import { AnimatePresence } from 'framer-motion'
import { ArchiveRestore, AlertCircle } from 'lucide-react'

export function PendingWork({ items, onCheckOff, onClearAll }) {
  const activeItems = items.filter(i => !i.checked)

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-3 px-1">
        <h2 className="text-sm font-semibold text-red-500 flex items-center gap-1">
          <AlertCircle size={16} /> Pending Work
        </h2>
        {activeItems.length > 0 && (
          <span className="text-[11px] font-medium text-white bg-red-400 px-2 py-0.5 rounded-full shadow-sm">
            {activeItems.length} tasks
          </span>
        )}
      </div>
      
      <div className="flex-1 overflow-y-auto px-1 pb-2 custom-scrollbar">
        <AnimatePresence>
          {activeItems.map(item => (
            <ChecklistItem 
              key={item.id}
              item={item}
              onToggle={onCheckOff}
              readOnly={true}
              isPending={true}
            />
          ))}
        </AnimatePresence>
        
        {activeItems.length === 0 && (
          <div className="text-center text-sm text-[var(--color-text-muted)] mt-10">
            You're all caught up!
          </div>
        )}
      </div>

      {activeItems.length > 0 && (
        <div className="pt-2 border-t border-[var(--color-border-divider)] mt-auto">
          <button 
            onClick={() => {
              if (window.confirm('Clear all pending work? This will mark them as discarded/done.')) {
                onClearAll()
              }
            }}
            className="w-full py-2 flex items-center justify-center gap-2 bg-red-50 hover:bg-red-500 hover:text-white text-red-600 rounded-lg font-medium transition-colors cursor-pointer text-sm shadow-sm"
          >
            <ArchiveRestore size={16} /> Clear All
          </button>
        </div>
      )}
    </div>
  )
}
