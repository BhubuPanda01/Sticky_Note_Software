import React from 'react'
import { ChecklistItem } from './ChecklistItem'
import { Plus } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import { v4 as uuidv4 } from 'uuid'

export function TodayTodo({ items, setItems }) {
  const handleToggle = (id, checked) => {
    setItems(items.map(i => i.id === id ? { ...i, checked } : i))
  }

  const handleChangeText = (id, text) => {
    setItems(items.map(i => i.id === id ? { ...i, text } : i))
  }

  const handleDelete = (id) => {
    setItems(items.filter(i => i.id !== id))
  }

  const handleAdd = () => {
    setItems([...items, { id: uuidv4(), text: '', checked: false, createdAt: new Date().toISOString() }])
  }

  const completedCount = items.filter(i => i.checked).length
  const totalCount = items.length

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-3 px-1">
        <h2 className="text-sm font-semibold text-[var(--color-accent-dark)]">Today's Tasks</h2>
        {totalCount > 0 && (
          <span className="text-[11px] font-medium text-[var(--color-text-muted)] bg-[var(--color-secondary-bg)] px-2 py-0.5 rounded-full">
            {completedCount}/{totalCount} done
          </span>
        )}
      </div>
      
      <div className="flex-1 overflow-y-auto px-1 pb-2 custom-scrollbar">
        <AnimatePresence>
          {items.map(item => (
            <ChecklistItem 
              key={item.id}
              item={item}
              onToggle={handleToggle}
              onChangeText={handleChangeText}
              onDelete={handleDelete}
            />
          ))}
        </AnimatePresence>
        
        {items.length === 0 && (
          <div className="text-center text-sm text-[var(--color-text-muted)] mt-10">
            No tasks for today. Add one below!
          </div>
        )}
      </div>

      <div className="pt-2 border-t border-[var(--color-border-divider)] mt-auto">
        <button 
          onClick={handleAdd}
          className="w-full py-2 flex items-center justify-center gap-2 bg-[var(--color-secondary-bg)] hover:bg-[var(--color-accent-primary)] hover:text-white text-[var(--color-accent-dark)] rounded-lg font-medium transition-colors cursor-pointer text-sm shadow-sm"
        >
          <Plus size={16} /> Add Task
        </button>
      </div>
    </div>
  )
}
