import React, { useState, useEffect } from 'react'
import { TitleBar } from './components/TitleBar'
import { TabNav } from './components/TabNav'
import { TodayTodo } from './components/TodayTodo'
import { Notes } from './components/Notes'
import { PlannedTomorrow } from './components/PlannedTomorrow'
import { PendingWork } from './components/PendingWork'
import { motion, AnimatePresence } from 'framer-motion'

function App() {
  const [activeTab, setActiveTab] = useState('today')
  const [alwaysOnTop, setAlwaysOnTop] = useState(true)
  
  // Data States
  const [todayTodo, setTodayTodo] = useState([])
  const [notes, setNotes] = useState('')
  const [plannedTomorrow, setPlannedTomorrow] = useState([])
  const [pendingWork, setPendingWork] = useState([])
  
  const [isLoaded, setIsLoaded] = useState(false)

  // Load from store on mount
  useEffect(() => {
    const loadData = async () => {
      const storedToday = await window.api.storeGet('todayTodo') || []
      const storedNotes = await window.api.storeGet('notes') || ''
      const storedTomorrow = await window.api.storeGet('plannedTomorrow') || []
      const storedPending = await window.api.storeGet('pendingWork') || []
      const settings = await window.api.storeGet('settings') || {}
      
      setTodayTodo(storedToday)
      setNotes(storedNotes)
      setPlannedTomorrow(storedTomorrow)
      setPendingWork(storedPending)
      setAlwaysOnTop(settings.alwaysOnTop !== false)
      
      setIsLoaded(true)
    }
    loadData()

    const onSwitch = () => setActiveTab('pending')
    window.api.onSwitchToPending(onSwitch)
    return () => window.api.offSwitchToPending(onSwitch)
  }, [])

  // Auto-save effects
  useEffect(() => {
    if (isLoaded) window.api.storeSet('todayTodo', todayTodo)
  }, [todayTodo, isLoaded])

  useEffect(() => {
    if (isLoaded) window.api.storeSet('notes', notes)
  }, [notes, isLoaded])

  useEffect(() => {
    if (isLoaded) window.api.storeSet('plannedTomorrow', plannedTomorrow)
  }, [plannedTomorrow, isLoaded])

  useEffect(() => {
    if (isLoaded) window.api.storeSet('pendingWork', pendingWork)
  }, [pendingWork, isLoaded])

  const handleToggleAlwaysOnTop = () => {
    const newVal = !alwaysOnTop
    setAlwaysOnTop(newVal)
    window.api.setAlwaysOnTop(newVal)
  }

  const handleCheckPending = (id, checked) => {
    if (checked) {
      setPendingWork(pendingWork.filter(p => p.id !== id))
    }
  }

  const handleClearAllPending = () => {
    setPendingWork([])
  }

  const pendingCount = pendingWork.filter(i => !i.checked).length

  if (!isLoaded) return <div className="h-screen bg-[var(--color-primary-bg)]" />

  return (
    <div className="h-screen flex flex-col bg-[var(--color-primary-bg)] rounded-xl overflow-hidden border border-[var(--color-border-divider)]">
      <TitleBar alwaysOnTop={alwaysOnTop} onToggleAlwaysOnTop={handleToggleAlwaysOnTop} />
      
      <TabNav activeTab={activeTab} onTabChange={setActiveTab} pendingCount={pendingCount} />
      
      <div className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 p-3"
          >
            {activeTab === 'today' && <TodayTodo items={todayTodo} setItems={setTodayTodo} />}
            {activeTab === 'notes' && <Notes notes={notes} setNotes={setNotes} />}
            {activeTab === 'tomorrow' && <PlannedTomorrow items={plannedTomorrow} setItems={setPlannedTomorrow} />}
            {activeTab === 'pending' && <PendingWork items={pendingWork} onCheckOff={handleCheckPending} onClearAll={handleClearAllPending} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default App
