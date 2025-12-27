import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  Play,
  Pause,
  Download,
  Volume2,
  VolumeX,
  Mic2,
  Drum,
  Music2,
  Guitar
} from 'lucide-react'
import WaveSurfer from 'wavesurfer.js'
import { getDownloadUrl, getAllStemsDownloadUrl } from '../services/api'
import { useProcessingStatus } from '../hooks/useProcessingStatus'

interface TrackDetailsProps {
  taskId: string
  onBack: () => void
}

const STEM_CONFIG: Record<string, { icon: React.ReactNode; color: string; label: string }> = {
  vocals: { icon: <Mic2 className="w-5 h-5" />, color: '#a855f7', label: 'Vocals' },
  drums: { icon: <Drum className="w-5 h-5" />, color: '#f97316', label: 'Drums' },
  bass: { icon: <Music2 className="w-5 h-5" />, color: '#3b82f6', label: 'Bass' },
  other: { icon: <Guitar className="w-5 h-5" />, color: '#22c55e', label: 'Other' },
}

export function TrackDetails({ taskId, onBack }: TrackDetailsProps) {
  const { data: status } = useProcessingStatus(taskId)
  const [activeStem, setActiveStem] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [mutedStems, setMutedStems] = useState<Set<string>>(new Set())
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const waveformRef = useRef<HTMLDivElement>(null)
  const wavesurferRef = useRef<WaveSurfer | null>(null)

  const stems = status?.stems || []

  useEffect(() => {
    if (activeStem && waveformRef.current) {
      if (wavesurferRef.current) {
        wavesurferRef.current.destroy()
      }

      const config = STEM_CONFIG[activeStem]

      const ws = WaveSurfer.create({
        container: waveformRef.current,
        waveColor: 'rgba(255, 255, 255, 0.3)',
        progressColor: config?.color || '#00dae8',
        cursorColor: '#ffffff',
        barWidth: 2,
        barGap: 1,
        barRadius: 2,
        height: 100,
        normalize: true,
      })

      ws.load(getDownloadUrl(taskId, activeStem))

      ws.on('ready', () => setDuration(ws.getDuration()))
      ws.on('audioprocess', () => setCurrentTime(ws.getCurrentTime()))
      ws.on('play', () => setIsPlaying(true))
      ws.on('pause', () => setIsPlaying(false))
      ws.on('finish', () => setIsPlaying(false))

      wavesurferRef.current = ws
    }

    return () => {
      wavesurferRef.current?.destroy()
    }
  }, [activeStem, taskId])

  // Auto-select first stem
  useEffect(() => {
    if (stems.length > 0 && !activeStem) {
      setActiveStem(stems[0])
    }
  }, [stems, activeStem])

  const togglePlay = () => {
    wavesurferRef.current?.playPause()
  }

  const toggleMute = (stem: string) => {
    setMutedStems(prev => {
      const next = new Set(prev)
      if (next.has(stem)) {
        next.delete(stem)
      } else {
        next.add(stem)
      }
      return next
    })
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-8 pb-0">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white/60 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Library
        </button>

        <h1 className="text-3xl font-bold mb-2">Track Details</h1>
        <p className="text-white/60">Preview and download your separated stems</p>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Waveform Player */}
          <div className="bg-dark-elevated rounded-xl p-6 mb-8">
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={togglePlay}
                className="w-12 h-12 rounded-full bg-accent flex items-center justify-center hover:bg-accent-hover transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 text-black" />
                ) : (
                  <Play className="w-5 h-5 text-black ml-0.5" />
                )}
              </button>

              <div className="flex-1">
                <p className="font-medium mb-1">
                  {activeStem ? STEM_CONFIG[activeStem]?.label || activeStem : 'Select a stem'}
                </p>
                <p className="text-sm text-white/50">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </p>
              </div>
            </div>

            <div ref={waveformRef} className="w-full" />
          </div>

          {/* Stem Selector */}
          <h2 className="text-lg font-semibold mb-4">Stems</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stems.map(stem => {
              const config = STEM_CONFIG[stem] || { icon: <Music2 className="w-5 h-5" />, color: '#666', label: stem }
              const isMuted = mutedStems.has(stem)
              const isActive = activeStem === stem

              return (
                <div
                  key={stem}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    isActive
                      ? 'border-accent bg-accent/10'
                      : 'border-subtle hover:border-white/30'
                  }`}
                  onClick={() => setActiveStem(stem)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${config.color}20`, color: config.color }}
                    >
                      {config.icon}
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleMute(stem) }}
                      className={`p-2 rounded-lg transition-colors ${
                        isMuted ? 'bg-red-500/20 text-red-400' : 'hover:bg-dark-hover'
                      }`}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="font-medium capitalize">{config.label}</p>
                </div>
              )
            })}
          </div>

          {/* Download Section */}
          <h2 className="text-lg font-semibold mb-4">Download</h2>
          <div className="space-y-3">
            {stems.map(stem => {
              const config = STEM_CONFIG[stem] || { label: stem }
              return (
                <a
                  key={stem}
                  href={getDownloadUrl(taskId, stem)}
                  download
                  className="flex items-center gap-4 p-4 bg-dark-elevated rounded-lg hover:bg-dark-hover transition-colors"
                >
                  <Download className="w-5 h-5 text-white/40" />
                  <span className="flex-1">{config.label}.wav</span>
                  <span className="text-sm text-white/40">WAV</span>
                </a>
              )
            })}

            <a
              href={getAllStemsDownloadUrl(taskId)}
              download
              className="flex items-center justify-center gap-2 p-4 bg-accent text-black font-medium rounded-lg hover:bg-accent-hover transition-colors"
            >
              <Download className="w-5 h-5" />
              Download All (ZIP)
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
