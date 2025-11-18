const API_URL = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/api`;

function getCsrfToken(): string {
  const name = 'csrftoken';
  const cookieValue = document.cookie
    .split('; ')
    .find(row => row.startsWith(name + '='))
    ?.split('=')[1];
  return cookieValue || '';
}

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
  comments: string;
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
    const response = await fetch(`${API_URL}/configurations/`, {
      credentials: 'include'
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch configurations');
    }
    
    const data = await response.json();
    return data.results || data;
  },
  
  get: async (id: string): Promise<Configuration> => {
    const response = await fetch(`${API_URL}/configurations/${id}/`, {
      credentials: 'include'
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch configuration');
    }
    
    return response.json();
  },
  
  create: async (data: ConfigData): Promise<Configuration> => {
    const response = await fetch(`${API_URL}/configurations/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCsrfToken(),
      },
      credentials: 'include',
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(JSON.stringify(error));
    }
    
    return response.json();
  },
  
  update: async (id: string, data: Partial<ConfigData>): Promise<Configuration> => {
    const response = await fetch(`${API_URL}/configurations/${id}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCsrfToken(),
      },
      credentials: 'include',
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      throw new Error('Failed to update configuration');
    }
    
    return response.json();
  },
  
  submit: async (id: string, comments: string = '', rentalStart: string = '', rentalEnd: string = ''): Promise<Configuration> => {
    const response = await fetch(`${API_URL}/configurations/${id}/submit/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCsrfToken(),
      },
      credentials: 'include',
      body: JSON.stringify({ 
        comments,
        rental_start: rentalStart,
        rental_end: rentalEnd
      })
    });
    
    if (!response.ok) {
      throw new Error('Failed to submit configuration');
    }
    
    return response.json();
  },
  
  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_URL}/configurations/${id}/`, {
      method: 'DELETE',
      headers: {
        'X-CSRFToken': getCsrfToken(),
      },
      credentials: 'include'
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete configuration');
    }
  }
};

export const adminService = {
  listSubmissions: async (): Promise<Configuration[]> => {
    const response = await fetch(`${API_URL}/admin/submissions/`, {
      credentials: 'include'
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch submissions');
    }
    
    const data = await response.json();
    return data.results || data;
  },
  
  updateStatus: async (id: string, status: string): Promise<Configuration> => {
    const response = await fetch(`${API_URL}/configurations/${id}/update_status/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCsrfToken(),
      },
      credentials: 'include',
      body: JSON.stringify({ status })
    });
    
    if (!response.ok) {
      throw new Error('Failed to update status');
    }
    
    return response.json();
  }
};
