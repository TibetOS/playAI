import { useEffect, useRef } from 'react'
import { Play, Pause } from 'lucide-react'
import { useAudioPlayer } from '../hooks/useAudioPlayer'

interface WaveformPlayerProps {
  audioUrl: string
  label: string
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export function WaveformPlayer({ audioUrl, label }: WaveformPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { isPlaying, currentTime, duration, initWaveSurfer, togglePlayPause } = useAudioPlayer()

  useEffect(() => {
    if (containerRef.current) {
      initWaveSurfer(containerRef.current, audioUrl)
    }
  }, [audioUrl, initWaveSurfer])

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center gap-3 mb-3">
        <button
          onClick={togglePlayPause}
          className="p-2 rounded-full bg-primary-500 text-white hover:bg-primary-600 transition-colors"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4" />
          )}
        </button>
        <span className="font-medium text-gray-700 capitalize">{label}</span>
        <span className="ml-auto text-sm text-gray-500">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </div>
      <div ref={containerRef} className="w-full" />
    </div>
  )
}
