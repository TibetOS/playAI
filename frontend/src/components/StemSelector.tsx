import { useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

interface StemSelectorProps {
  stems: string[]
  activeStem: string | null
  onStemSelect: (stem: string) => void
}

const STEM_COLORS: Record<string, string> = {
  vocals: 'bg-purple-100 border-purple-300 text-purple-800',
  drums: 'bg-orange-100 border-orange-300 text-orange-800',
  bass: 'bg-blue-100 border-blue-300 text-blue-800',
  other: 'bg-green-100 border-green-300 text-green-800',
}

const STEM_LABELS: Record<string, string> = {
  vocals: 'Vocals',
  drums: 'Drums',
  bass: 'Bass',
  other: 'Other (Guitar, Keys, etc.)',
}

export function StemSelector({ stems, activeStem, onStemSelect }: StemSelectorProps) {
  const [mutedStems, setMutedStems] = useState<Set<string>>(new Set())

  const toggleMute = (stem: string, e: React.MouseEvent) => {
    e.stopPropagation()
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

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stems.map(stem => (
        <button
          key={stem}
          onClick={() => onStemSelect(stem)}
          className={`
            p-4 rounded-lg border-2 transition-all
            ${STEM_COLORS[stem] || 'bg-gray-100 border-gray-300 text-gray-800'}
            ${activeStem === stem ? 'ring-2 ring-primary-500 ring-offset-2' : ''}
            hover:shadow-md
          `}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium">{STEM_LABELS[stem] || stem}</span>
            <button
              onClick={(e) => toggleMute(stem, e)}
              className="p-1 rounded hover:bg-white/50 transition-colors"
            >
              {mutedStems.has(stem) ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
          </div>
          <div className="h-1 bg-white/50 rounded-full overflow-hidden">
            <div className="h-full w-3/4 bg-current opacity-50 rounded-full" />
          </div>
        </button>
      ))}
    </div>
  )
}
