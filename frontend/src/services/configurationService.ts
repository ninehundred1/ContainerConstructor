import { authService } from './auth';

const API_URL = 'http://localhost:8000/api';

export interface Configuration {
  id: string;
  user: string;
  user_username: string;
  user_email: string;
  name: string;
  description: string;
  config_data: {
    containers: any[];
    environment?: string;
  };
  thumbnail_url: string;
  is_public: boolean;
  status: string;
  is_submitted: boolean;
  submitted_at: string | null;
  created_at: string;
  updated_at: string;
}

interface ConfigData {
  name: string;
  description?: string;
  config_data: any;
  thumbnail_url?: string;
}

export const configurationService = {
  list: async (): Promise<Configuration[]> => {
    const token = authService.getToken();
    if (!token) {
      throw new Error('Authentication required');
    }
    
    const response = await fetch(`${API_URL}/configurations/`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    if (!response.ok) {
      if (response.status === 401) {
        await authService.refreshAccessToken();
        return configurationService.list();
      }
      throw new Error('Failed to fetch configurations');
    }
    
    const data = await response.json();
    return data.results || data;
  },
  
  get: async (id: string): Promise<Configuration> => {
    const token = authService.getToken();
    if (!token) {
      throw new Error('Authentication required');
    }
    
    const response = await fetch(`${API_URL}/configurations/${id}/`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    if (!response.ok) {
      if (response.status === 401) {
        await authService.refreshAccessToken();
        return configurationService.get(id);
      }
      throw new Error('Failed to fetch configuration');
    }
    
    return response.json();
  },
  
  create: async (data: ConfigData): Promise<Configuration> => {
    const token = authService.getToken();
    if (!token) {
      throw new Error('Authentication required');
    }
    
    const response = await fetch(`${API_URL}/configurations/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      if (response.status === 401) {
        await authService.refreshAccessToken();
        return configurationService.create(data);
      }
      const error = await response.json();
      throw new Error(JSON.stringify(error));
    }
    
    return response.json();
  },
  
  update: async (id: string, data: Partial<ConfigData>): Promise<Configuration> => {
    const token = authService.getToken();
    if (!token) {
      throw new Error('Authentication required');
    }
    
    const response = await fetch(`${API_URL}/configurations/${id}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      if (response.status === 401) {
        await authService.refreshAccessToken();
        return configurationService.update(id, data);
      }
      throw new Error('Failed to update configuration');
    }
    
    return response.json();
  },
  
  submit: async (id: string): Promise<Configuration> => {
    const token = authService.getToken();
    if (!token) {
      throw new Error('Authentication required');
    }
    
    const response = await fetch(`${API_URL}/configurations/${id}/submit/`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    if (!response.ok) {
      if (response.status === 401) {
        await authService.refreshAccessToken();
        return configurationService.submit(id);
      }
      throw new Error('Failed to submit configuration');
    }
    
    return response.json();
  },
  
  delete: async (id: string): Promise<void> => {
    const token = authService.getToken();
    if (!token) {
      throw new Error('Authentication required');
    }
    
    const response = await fetch(`${API_URL}/configurations/${id}/`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    if (!response.ok && response.status !== 401) {
      throw new Error('Failed to delete configuration');
    }
  }
};

export const adminService = {
  listSubmissions: async (): Promise<Configuration[]> => {
    const token = authService.getToken();
    if (!token) {
      throw new Error('Authentication required');
    }
    
    const response = await fetch(`${API_URL}/admin/submissions/`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    if (!response.ok) {
      if (response.status === 401) {
        await authService.refreshAccessToken();
        return adminService.listSubmissions();
      }
      throw new Error('Failed to fetch submissions');
    }
    
    const data = await response.json();
    return data.results || data;
  },
  
  updateStatus: async (id: string, status: string): Promise<Configuration> => {
    const token = authService.getToken();
    if (!token) {
      throw new Error('Authentication required');
    }
    
    const response = await fetch(`${API_URL}/configurations/${id}/update_status/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ status })
    });
    
    if (!response.ok) {
      if (response.status === 401) {
        await authService.refreshAccessToken();
        return adminService.updateStatus(id, status);
      }
      throw new Error('Failed to update status');
    }
    
    return response.json();
  }
};
