import { useState } from 'react'
import { Layout } from './components/Layout'
import { TrackLibrary } from './pages/TrackLibrary'
import { SeparateTracks } from './pages/SeparateTracks'
import { TrackDetails } from './pages/TrackDetails'

type View = 'library' | 'separate' | 'details'

function App() {
  const [currentView, setCurrentView] = useState<View>('library')
  const [activePath, setActivePath] = useState('/separation')
  const [currentTaskId, setCurrentTaskId] = useState<string | null>(null)

  const handleNavigate = (path: string) => {
    setActivePath(path)
    if (path === '/separation') {
      setCurrentView('library')
    }
  }

  const handleNewTrack = () => {
    setCurrentView('separate')
  }

  const handleBackToLibrary = () => {
    setCurrentView('library')
  }

  const handleProcessingComplete = (taskId: string) => {
    setCurrentTaskId(taskId)
    setCurrentView('details')
  }

  return (
    <Layout activePath={activePath} onNavigate={handleNavigate}>
      {currentView === 'library' && (
        <TrackLibrary onNewTrack={handleNewTrack} />
      )}
      {currentView === 'separate' && (
        <SeparateTracks
          onBack={handleBackToLibrary}
          onComplete={handleProcessingComplete}
        />
      )}
      {currentView === 'details' && currentTaskId && (
        <TrackDetails
          taskId={currentTaskId}
          onBack={handleBackToLibrary}
        />
      )}
    </Layout>
  )
}

export default App
