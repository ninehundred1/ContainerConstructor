import apiClient from './api'

export interface Quote {
  id: string
  configuration: string
  customer_name: string
  customer_email: string
  customer_phone: string
  company_name: string
  event_date: string
  event_location: string
  duration_days: number
  requirements: string
  estimated_price: string
  final_price: string | null
  status: 'pending' | 'reviewed' | 'approved' | 'rejected' | 'expired'
  status_display: string
  admin_notes: string
  expires_at: string
  created_at: string
  updated_at: string
}

export interface CreateQuoteData {
  configuration: string
  customer_name: string
  customer_email: string
  customer_phone: string
  company_name?: string
  event_date: string
  event_location: string
  duration_days: number
  requirements: string
}

export const quoteService = {
  create: async (data: CreateQuoteData): Promise<Quote> => {
    const response = await apiClient.post('/quotes/', data)
    return response.data
  },

  get: async (id: string): Promise<Quote> => {
    const response = await apiClient.get(`/quotes/${id}/`)
    return response.data
  },

  list: async (): Promise<Quote[]> => {
    const response = await apiClient.get('/quotes/')
    return response.data
  },
}
