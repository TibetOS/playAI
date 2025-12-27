import { useState, useRef, useEffect, useCallback } from 'react'
import WaveSurfer from 'wavesurfer.js'

interface UseAudioPlayerOptions {
  onReady?: () => void
  onFinish?: () => void
}

export function useAudioPlayer(options: UseAudioPlayerOptions = {}) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const wavesurferRef = useRef<WaveSurfer | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)

  const initWaveSurfer = useCallback((container: HTMLDivElement, audioUrl: string) => {
    if (wavesurferRef.current) {
      wavesurferRef.current.destroy()
    }

    const ws = WaveSurfer.create({
      container,
      waveColor: '#94a3b8',
      progressColor: '#0ea5e9',
      cursorColor: '#0284c7',
      barWidth: 2,
      barGap: 1,
      barRadius: 2,
      height: 80,
      normalize: true,
    })

    ws.load(audioUrl)

    ws.on('ready', () => {
      setDuration(ws.getDuration())
      options.onReady?.()
    })

    ws.on('audioprocess', () => {
      setCurrentTime(ws.getCurrentTime())
    })

    ws.on('finish', () => {
      setIsPlaying(false)
      options.onFinish?.()
    })

    ws.on('play', () => setIsPlaying(true))
    ws.on('pause', () => setIsPlaying(false))

    wavesurferRef.current = ws
    containerRef.current = container
  }, [options])

  const play = useCallback(() => {
    wavesurferRef.current?.play()
  }, [])

  const pause = useCallback(() => {
    wavesurferRef.current?.pause()
  }, [])

  const togglePlayPause = useCallback(() => {
    wavesurferRef.current?.playPause()
  }, [])

  const seekTo = useCallback((progress: number) => {
    wavesurferRef.current?.seekTo(progress)
  }, [])

  useEffect(() => {
    return () => {
      wavesurferRef.current?.destroy()
    }
  }, [])

  return {
    isPlaying,
    currentTime,
    duration,
    initWaveSurfer,
    play,
    pause,
    togglePlayPause,
    seekTo,
  }
}
