import { useState } from 'react'
import LandingPage from './components/LandingPage'
import Dashboard from './components/Dashboard'
import MockInterviewModal from './components/MockInterviewModal'

function App() {
  const [currentView, setCurrentView] = useState('dashboard') // 'landing' | 'dashboard'
  const [activeTab, setActiveTab] = useState('overview')
  const [showInterviewModal, setShowInterviewModal] = useState(false)

  const handleStartTab = (tabName = 'overview') => {
    setActiveTab(tabName)
    setCurrentView('dashboard')
  }

  const handleGoHome = () => {
    setCurrentView('landing')
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      {currentView === 'landing' && (
        <LandingPage
          onStart={handleStartTab}
          onOpenInterview={() => setShowInterviewModal(true)}
        />
      )}

      {currentView === 'dashboard' && (
        <Dashboard
          initialTab={activeTab}
          onHomeClick={handleGoHome}
        />
      )}

      {showInterviewModal && (
        <MockInterviewModal
          onClose={() => setShowInterviewModal(false)}
          initialRole="Computer Science & AI Engineer"
        />
      )}
    </div>
  )
}

export default App
