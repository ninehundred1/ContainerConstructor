import apiClient from './api'

export interface ContainerType {
  id: number
  name: string
  slug: string
  description: string
  base_price: string
  dimensions_length: string
  dimensions_width: string
  dimensions_height: string
  model_url: string
  thumbnail_url: string
  available_interiors: InteriorStyle[]
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface ColorOption {
  id: number
  name: string
  hex_code: string
  price_modifier: string
  material_properties: Record<string, any>
  is_active: boolean
}

export interface InteriorStyle {
  id: number
  name: string
  interior_type: string
  interior_type_display: string
  description: string
  price_modifier: string
  model_url: string
  thumbnail_url: string
  is_active: boolean
}

export interface Environment {
  id: number
  name: string
  slug: string
  description: string
  hdri_url: string
  thumbnail_url: string
  lighting_config: Record<string, any>
  ground_texture_url: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export const containerService = {
  getContainerTypes: async (): Promise<ContainerType[]> => {
    const response = await apiClient.get('/container-types/')
    return response.data.results || response.data
  },

  getColors: async (containerType?: string): Promise<ColorOption[]> => {
    const params = containerType ? { container_type: containerType } : {}
    const response = await apiClient.get('/colors/', { params })
    return response.data.results || response.data
  },

  getInteriors: async (containerType?: string): Promise<InteriorStyle[]> => {
    const params = containerType ? { container_type: containerType } : {}
    const response = await apiClient.get('/interiors/', { params })
    return response.data.results || response.data
  },

  getEnvironments: async (): Promise<Environment[]> => {
    const response = await apiClient.get('/environments/')
    return response.data.results || response.data
  },
}
