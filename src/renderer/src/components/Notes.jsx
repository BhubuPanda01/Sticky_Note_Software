import React from 'react'

export function Notes({ notes, setNotes }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-3 px-1">
        <h2 className="text-sm font-semibold text-[var(--color-accent-dark)]">Scratchpad</h2>
      </div>
      
      <div className="flex-1 bg-white rounded-lg shadow-sm border border-transparent focus-within:border-[var(--color-accent-primary)] overflow-hidden transition-colors flex flex-col mb-2">
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full h-full flex-1 p-3 resize-none outline-none text-sm text-[var(--color-text-primary)] custom-scrollbar selectable"
          placeholder="Jot down anything here..."
        />
      </div>
    </div>
  )
}
