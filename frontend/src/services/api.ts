import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || ''

const api = axios.create({
  baseURL: API_BASE_URL,
})

export interface UploadResponse {
  task_id: string
  filename: string
  message: string
}

export interface TaskStatusResponse {
  task_id: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  progress: number
  message: string
  stems: string[] | null
  error: string | null
}

export const uploadAudio = async (file: File): Promise<UploadResponse> => {
  const formData = new FormData()
  formData.append('file', file)

  const response = await api.post<UploadResponse>('/api/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })

  return response.data
}

export const getTaskStatus = async (taskId: string): Promise<TaskStatusResponse> => {
  const response = await api.get<TaskStatusResponse>(`/api/status/${taskId}`)
  return response.data
}

export const getDownloadUrl = (taskId: string, stem: string): string => {
  return `${API_BASE_URL}/api/download/${taskId}/${stem}`
}

export const getAllStemsDownloadUrl = (taskId: string): string => {
  return `${API_BASE_URL}/api/download/${taskId}/all`
}
