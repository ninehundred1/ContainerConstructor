const API_URL = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/api`;

interface LoginResponse {
  access: string;
  refresh: string;
  user: User;
}

interface User {
  id: string;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  is_staff: boolean;
}

interface RegisterData {
  username: string;
  email: string;
  password: string;
  password_confirm: string;
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  company_name?: string;
}

export const authService = {
  login: async (username: string, password: string): Promise<LoginResponse> => {
    const response = await fetch(`${API_URL}/auth/token/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Login failed');
    }
    
    const data = await response.json();
    localStorage.setItem('token', data.access);
    localStorage.setItem('refreshToken', data.refresh);
    
    const user = await authService.getCurrentUser();
    
    return {
      access: data.access,
      refresh: data.refresh,
      user
    };
  },
  
  register: async (data: RegisterData): Promise<LoginResponse> => {
    const response = await fetch(`${API_URL}/auth/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(JSON.stringify(error));
    }
    
    const result = await response.json();
    localStorage.setItem('token', result.access);
    localStorage.setItem('refreshToken', result.refresh);
    
    return result;
  },
  
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
  },
  
  getToken: (): string | null => {
    return localStorage.getItem('token');
  },
  
  getRefreshToken: (): string | null => {
    return localStorage.getItem('refreshToken');
  },
  
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('token');
  },
  
  getCurrentUser: async (): Promise<User> => {
    const token = authService.getToken();
    if (!token) {
      throw new Error('No token found');
    }
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return {
        id: payload.user_id,
        username: payload.username || '',
        email: payload.email || '',
        first_name: payload.first_name || '',
        last_name: payload.last_name || '',
        is_staff: payload.is_staff || false,
      };
    } catch (err) {
      throw new Error('Invalid token');
    }
  },
  
  refreshAccessToken: async (): Promise<string> => {
    const refreshToken = authService.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token found');
    }
    
    const response = await fetch(`${API_URL}/auth/token/refresh/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh: refreshToken })
    });
    
    if (!response.ok) {
      authService.logout();
      throw new Error('Token refresh failed');
    }
    
    const data = await response.json();
    localStorage.setItem('token', data.access);
    return data.access;
  }
};
