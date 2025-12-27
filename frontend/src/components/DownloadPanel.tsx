import { Download, FileAudio, Package } from 'lucide-react'
import { getDownloadUrl, getAllStemsDownloadUrl } from '../services/api'

interface DownloadPanelProps {
  taskId: string
  stems: string[]
}

const STEM_LABELS: Record<string, string> = {
  vocals: 'Vocals',
  drums: 'Drums',
  bass: 'Bass',
  other: 'Other',
}

export function DownloadPanel({ taskId, stems }: DownloadPanelProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Download className="w-5 h-5" />
        Download Stems
      </h3>

      <div className="space-y-3">
        {stems.map(stem => (
          <a
            key={stem}
            href={getDownloadUrl(taskId, stem)}
            download
            className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors group"
          >
            <FileAudio className="w-5 h-5 text-gray-400 group-hover:text-primary-500" />
            <span className="flex-1 font-medium text-gray-700">
              {STEM_LABELS[stem] || stem}.wav
            </span>
            <Download className="w-4 h-4 text-gray-400 group-hover:text-primary-500" />
          </a>
        ))}

        <div className="pt-3 border-t border-gray-200">
          <a
            href={getAllStemsDownloadUrl(taskId)}
            download
            className="flex items-center justify-center gap-2 w-full p-3 rounded-lg bg-primary-500 text-white hover:bg-primary-600 transition-colors font-medium"
          >
            <Package className="w-5 h-5" />
            Download All (ZIP)
          </a>
        </div>
      </div>
    </div>
  )
}
