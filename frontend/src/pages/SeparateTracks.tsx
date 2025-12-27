import { useState, useCallback } from 'react'
import { useMutation } from '@tanstack/react-query'
import {
  ArrowLeft,
  Plus,
  Mic2,
  Guitar,
  Drum,
  Piano,
  Music2,
  Wind,
  Waves,
  MessageSquare,
  Lock,
  ChevronDown,
  Loader2,
  Zap
} from 'lucide-react'
import { uploadAudio } from '../services/api'
import { useProcessingStatus } from '../hooks/useProcessingStatus'

type SeparationType = '4-stems' | '2-stems' | 'custom'

interface SeparateTracksProps {
  onBack: () => void
  onComplete: (taskId: string) => void
}

const ACCEPTED_EXTENSIONS = ['.mp3', '.wav', '.flac', '.m4a', '.ogg', '.aac']

export function SeparateTracks({ onBack, onComplete }: SeparateTracksProps) {
  const [activeTab, setActiveTab] = useState<'local' | 'cloud'>('local')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [separationType, setSeparationType] = useState<SeparationType>('4-stems')
  const [isDragging, setIsDragging] = useState(false)
  const [taskId, setTaskId] = useState<string | null>(null)
  const [hiFi, setHiFi] = useState(false)

  const { data: status } = useProcessingStatus(taskId)

  const uploadMutation = useMutation({
    mutationFn: uploadAudio,
    onSuccess: (data) => {
      setTaskId(data.task_id)
    },
  })

  // Handle completion
  if (status?.status === 'completed' && taskId) {
    onComplete(taskId)
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) setSelectedFile(file)
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) setSelectedFile(file)
  }, [])

  const handleSubmit = () => {
    if (selectedFile) {
      uploadMutation.mutate(selectedFile)
    }
  }

  const isProcessing = uploadMutation.isPending || (status?.status === 'processing')

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-8 pb-0">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white/60 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <h1 className="text-3xl font-bold mb-2">Separate tracks</h1>
        <p className="text-white/60">
          {selectedFile ? 'Select tracks to separate' : 'Isolate vocals and instruments'}
        </p>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 pt-6">
        {!selectedFile ? (
          /* Upload Section */
          <div className="max-w-2xl mx-auto">
            {/* Tabs */}
            <div className="flex border-b border-subtle mb-8">
              <button
                onClick={() => setActiveTab('local')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'local'
                    ? 'border-white text-white'
                    : 'border-transparent text-white/50 hover:text-white'
                }`}
              >
                Local files
              </button>
              <button
                onClick={() => setActiveTab('cloud')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'cloud'
                    ? 'border-white text-white'
                    : 'border-transparent text-white/50 hover:text-white'
                }`}
              >
                Cloud storage
              </button>
            </div>

            {/* Drop Zone */}
            <div
              onDrop={handleDrop}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
              onDragLeave={() => setIsDragging(false)}
              className={`
                relative border-2 border-dashed rounded-xl p-16
                flex flex-col items-center justify-center
                transition-all duration-200
                ${isDragging
                  ? 'border-accent bg-accent/5'
                  : 'border-subtle hover:border-white/30'
                }
              `}
            >
              <input
                type="file"
                accept={ACCEPTED_EXTENSIONS.join(',')}
                onChange={handleFileSelect}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />

              <div className="w-12 h-12 rounded-full bg-dark-elevated flex items-center justify-center mb-4">
                <Plus className="w-6 h-6 text-accent" />
              </div>

              <p className="text-white mb-2">Drop or select up to 5 files here</p>
              <p className="text-sm text-white/40">
                Supported: MP3, WAV, FLAC, M4A, MOV, WMA
              </p>
            </div>
          </div>
        ) : (
          /* Separation Options */
          <div className="max-w-3xl mx-auto">
            {/* Selected File Info */}
            <div className="flex items-center gap-3 mb-8 p-4 bg-dark-elevated rounded-lg">
              <Music2 className="w-5 h-5 text-accent" />
              <span className="flex-1 truncate">{selectedFile.name}</span>
              <button
                onClick={() => setSelectedFile(null)}
                className="text-sm text-white/50 hover:text-white"
              >
                Change
              </button>
            </div>

            {/* Basic Separation */}
            <h2 className="text-lg font-semibold mb-4">Basic separation</h2>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button
                onClick={() => setSeparationType('4-stems')}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  separationType === '4-stems'
                    ? 'border-accent bg-accent/10'
                    : 'border-subtle hover:border-white/30'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Waves className="w-5 h-5" />
                  <span className="font-medium">Vocals, Drums, Bass, Other</span>
                </div>
                <p className="text-sm text-white/50">4 Tracks</p>
              </button>

              <button
                onClick={() => setSeparationType('2-stems')}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  separationType === '2-stems'
                    ? 'border-accent bg-accent/10'
                    : 'border-subtle hover:border-white/30'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Waves className="w-5 h-5" />
                  <span className="font-medium">Vocals, Instrumental</span>
                </div>
                <p className="text-sm text-white/50">2 Tracks</p>
              </button>
            </div>

            {/* Custom Separation */}
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-lg font-semibold">Custom separation</h2>
              <span className="text-xs text-white/40 bg-dark-elevated px-2 py-0.5 rounded">Premium</span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                { icon: <Mic2 className="w-5 h-5" />, label: 'Vocals', available: true },
                { icon: <Guitar className="w-5 h-5" />, label: 'Guitar', available: true },
                { icon: <Music2 className="w-5 h-5" />, label: 'Bass', available: false },
                { icon: <Drum className="w-5 h-5" />, label: 'Drums', available: true },
                { icon: <Piano className="w-5 h-5" />, label: 'Piano', available: false },
                { icon: <Music2 className="w-5 h-5" />, label: 'Keys', available: false },
                { icon: <Wind className="w-5 h-5" />, label: 'Wind', available: false },
                { icon: <Music2 className="w-5 h-5" />, label: 'Strings', available: false },
              ].map((item) => (
                <button
                  key={item.label}
                  disabled={!item.available}
                  className={`flex items-center justify-between p-4 rounded-lg border border-subtle transition-colors ${
                    item.available
                      ? 'hover:border-white/30 cursor-pointer'
                      : 'opacity-50 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {item.available ? (
                    <ChevronDown className="w-4 h-4 text-white/40" />
                  ) : (
                    <Lock className="w-4 h-4 text-white/40" />
                  )}
                </button>
              ))}
            </div>

            {/* Multimedia Tracks */}
            <h2 className="text-lg font-semibold mb-2">Multimedia tracks</h2>
            <p className="text-sm text-white/50 mb-4">For film, TV, podcasts, and more</p>

            <button className="w-full flex items-center justify-between p-4 rounded-lg border border-subtle hover:border-white/30 transition-colors mb-8">
              <div className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5" />
                <div className="text-left">
                  <p>Dialogue, Soundtrack, Effects</p>
                  <p className="text-sm text-white/50">3 Tracks</p>
                </div>
              </div>
              <Lock className="w-4 h-4 text-white/40" />
            </button>

            {/* Processing Status */}
            {isProcessing && status && (
              <div className="mb-8 p-4 bg-dark-elevated rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  <Loader2 className="w-5 h-5 text-accent animate-spin" />
                  <span>{status.message}</span>
                </div>
                <div className="h-2 bg-dark-bg rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent transition-all duration-300"
                    style={{ width: `${status.progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      {selectedFile && (
        <div className="border-t border-subtle p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {uploadMutation.isPending && (
              <div className="flex items-center gap-2 text-white/60">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Uploading...</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            {/* HI-FI Toggle */}
            <button
              onClick={() => setHiFi(!hiFi)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-colors ${
                hiFi ? 'bg-accent text-black' : 'bg-dark-elevated text-white/60'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">HI-FI</span>
            </button>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={isProcessing}
              className="flex items-center gap-2 px-6 py-2.5 bg-accent text-black font-medium rounded-lg hover:bg-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit
              <ArrowLeft className="w-4 h-4 rotate-180" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
