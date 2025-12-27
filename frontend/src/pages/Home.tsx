import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { AudioUploader } from '../components/AudioUploader'
import { ProcessingStatus } from '../components/ProcessingStatus'
import { WaveformPlayer } from '../components/WaveformPlayer'
import { StemSelector } from '../components/StemSelector'
import { DownloadPanel } from '../components/DownloadPanel'
import { useProcessingStatus } from '../hooks/useProcessingStatus'
import { uploadAudio, getDownloadUrl } from '../services/api'
import { RefreshCw } from 'lucide-react'

export function Home() {
  const [taskId, setTaskId] = useState<string | null>(null)
  const [activeStem, setActiveStem] = useState<string | null>(null)
  const [uploadError, setUploadError] = useState<string | null>(null)

  const uploadMutation = useMutation({
    mutationFn: uploadAudio,
    onSuccess: (data) => {
      setTaskId(data.task_id)
      setUploadError(null)
      setActiveStem(null)
    },
    onError: (error: Error) => {
      setUploadError(error.message || 'Upload failed')
    },
  })

  const { data: status } = useProcessingStatus(taskId)

  const handleFileSelect = (file: File) => {
    uploadMutation.mutate(file)
  }

  const handleReset = () => {
    setTaskId(null)
    setActiveStem(null)
    setUploadError(null)
  }

  const isCompleted = status?.status === 'completed'
  const stems = status?.stems || []

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Play<span className="text-primary-500">AI</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            AI-powered audio separation. Upload your track and get individual stems for
            vocals, drums, bass, and more.
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Upload or Reset */}
          {!taskId ? (
            <AudioUploader
              onFileSelect={handleFileSelect}
              isUploading={uploadMutation.isPending}
              error={uploadError}
            />
          ) : (
            <div className="flex justify-center">
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Process Another Track
              </button>
            </div>
          )}

          {/* Processing Status */}
          {status && !isCompleted && (
            <ProcessingStatus
              status={status.status}
              progress={status.progress}
              message={status.message}
              error={status.error}
            />
          )}

          {/* Results */}
          {isCompleted && stems.length > 0 && (
            <>
              {/* Stem Selector */}
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  Select a Stem to Preview
                </h2>
                <StemSelector
                  stems={stems}
                  activeStem={activeStem}
                  onStemSelect={setActiveStem}
                />
              </div>

              {/* Waveform Player */}
              {activeStem && taskId && (
                <WaveformPlayer
                  audioUrl={getDownloadUrl(taskId, activeStem)}
                  label={activeStem}
                />
              )}

              {/* Download Panel */}
              <DownloadPanel taskId={taskId!} stems={stems} />
            </>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-sm text-gray-500">
          <p>Powered by Demucs AI model</p>
        </footer>
      </div>
    </div>
  )
}
