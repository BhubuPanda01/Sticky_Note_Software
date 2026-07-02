import React from 'react'
import { motion } from 'framer-motion'
import { Check, Trash2, GripVertical, AlertCircle } from 'lucide-react'

export function ChecklistItem({ item, onToggle, onChangeText, onDelete, readOnly, isPending }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, height: 0, marginBottom: 0, overflow: 'hidden' }}
      transition={{ duration: 0.2 }}
      className="group flex items-start gap-2 p-2 mb-2 bg-white rounded-lg shadow-sm border border-transparent hover:border-[var(--color-border-divider)] transition-colors"
    >
      {!readOnly && !isPending && (
        <div className="mt-1 cursor-grab opacity-0 group-hover:opacity-40 hover:opacity-100 transition-opacity">
          <GripVertical size={16} />
        </div>
      )}
      
      <button 
        onClick={() => onToggle(item.id, !item.checked)}
        className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors cursor-pointer ${
          item.checked 
            ? 'bg-[var(--color-success-checked)] border-[var(--color-success-checked)] text-white' 
            : 'border-[var(--color-accent-primary)] hover:bg-[var(--color-secondary-bg)]'
        }`}
      >
        {item.checked && <Check size={12} strokeWidth={3} />}
      </button>

      <div className="flex-1 min-w-0">
        {readOnly || isPending ? (
          <div className={`w-full text-sm py-1 break-words ${item.checked ? 'line-through text-[var(--color-text-muted)]' : 'text-[var(--color-text-primary)]'}`}>
            {item.text}
          </div>
        ) : (
          <input
            type="text"
            value={item.text}
            onChange={(e) => onChangeText(item.id, e.target.value)}
            className={`w-full bg-transparent text-sm py-1 outline-none ${item.checked ? 'line-through text-[var(--color-text-muted)]' : 'text-[var(--color-text-primary)]'}`}
            placeholder="Type a task..."
          />
        )}
        
        {isPending && item.originDate && (
          <div className="flex items-center text-[10px] text-orange-500 mt-1 font-medium">
            <AlertCircle size={10} className="mr-1" />
            From {new Date(item.originDate).toLocaleDateString()}
          </div>
        )}
      </div>

      {!readOnly && (
        <button 
          onClick={() => onDelete(item.id)}
          className="mt-1 p-1 opacity-0 group-hover:opacity-100 text-[var(--color-text-muted)] hover:text-red-500 hover:bg-red-50 rounded transition-all cursor-pointer"
        >
          <Trash2 size={16} />
        </button>
      )}
    </motion.div>
  )
}
