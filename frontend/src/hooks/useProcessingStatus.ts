import { useQuery } from '@tanstack/react-query'
import { getTaskStatus, TaskStatusResponse } from '../services/api'

export function useProcessingStatus(taskId: string | null) {
  return useQuery<TaskStatusResponse>({
    queryKey: ['taskStatus', taskId],
    queryFn: () => getTaskStatus(taskId!),
    enabled: !!taskId,
    refetchInterval: (query) => {
      const data = query.state.data
      if (!data) return 2000
      if (data.status === 'completed' || data.status === 'failed') {
        return false
      }
      return 2000
    },
  })
}
