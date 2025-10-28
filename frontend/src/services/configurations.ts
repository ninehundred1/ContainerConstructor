import apiClient from './api'

export interface Configuration {
  id: string
  user: number | null
  user_username: string
  name: string
  description: string
  config_data: Record<string, any>
  thumbnail_url: string
  is_public: boolean
  view_count: number
  last_viewed_at: string | null
  created_at: string
  updated_at: string
}

export interface CreateConfigurationData {
  name: string
  description?: string
  config_data: Record<string, any>
  is_public?: boolean
}

export const configurationService = {
  list: async (): Promise<Configuration[]> => {
    const response = await apiClient.get('/configurations/')
    return response.data
  },

  get: async (id: string): Promise<Configuration> => {
    const response = await apiClient.get(`/configurations/${id}/`)
    return response.data
  },

  create: async (data: CreateConfigurationData): Promise<Configuration> => {
    const response = await apiClient.post('/configurations/', data)
    return response.data
  },

  update: async (id: string, data: Partial<CreateConfigurationData>): Promise<Configuration> => {
    const response = await apiClient.put(`/configurations/${id}/`, data)
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/configurations/${id}/`)
  },
}
