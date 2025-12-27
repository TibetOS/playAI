import { Loader2, CheckCircle, XCircle, Clock } from 'lucide-react'

interface ProcessingStatusProps {
  status: 'pending' | 'processing' | 'completed' | 'failed'
  progress: number
  message: string
  error?: string | null
}

export function ProcessingStatus({ status, progress, message, error }: ProcessingStatusProps) {
  const getStatusIcon = () => {
    switch (status) {
      case 'pending':
        return <Clock className="w-6 h-6 text-gray-400" />
      case 'processing':
        return <Loader2 className="w-6 h-6 text-primary-500 animate-spin" />
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-500" />
      case 'failed':
        return <XCircle className="w-6 h-6 text-red-500" />
    }
  }

  const getStatusColor = () => {
    switch (status) {
      case 'pending':
        return 'bg-gray-100 border-gray-200'
      case 'processing':
        return 'bg-primary-50 border-primary-200'
      case 'completed':
        return 'bg-green-50 border-green-200'
      case 'failed':
        return 'bg-red-50 border-red-200'
    }
  }

  return (
    <div className={`p-6 rounded-xl border ${getStatusColor()}`}>
      <div className="flex items-center gap-4">
        {getStatusIcon()}
        <div className="flex-1">
          <p className="font-medium text-gray-800 capitalize">{status}</p>
          <p className="text-sm text-gray-600">{message}</p>
        </div>
      </div>

      {status === 'processing' && (
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-500 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {error && (
        <p className="mt-3 text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}
