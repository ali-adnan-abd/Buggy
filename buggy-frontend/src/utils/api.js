const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = {
  async register(username, email, password) {
    const response = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, email, password }),
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Registration failed');
    }
    return data;
  },

  async login(email, password) {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }
    return data;
  },

  async getUserProfile() {
    const response = await fetch(`${BASE_URL}/auth/me`, {
      method: 'GET',
      headers: this.getAuthHeaders(),
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch user profile');
    }
    return data;
  },

  async startScan(url) {
    const response = await fetch(`${BASE_URL}/scan`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ url }),
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Scan failed to start');
    }
    return data;
  },

  async getReports() {
    const response = await fetch(`${BASE_URL}/reports`, {
      method: 'GET',
      headers: this.getAuthHeaders(),
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch reports');
    }
    return data;
  },

  async getReportById(reportId) {
    const response = await fetch(`${BASE_URL}/reports/${reportId}`, {
      method: 'GET',
      headers: this.getAuthHeaders(),
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch report');
    }
    return data;
  },

  async deleteReport(reportId) {
    const response = await fetch(`${BASE_URL}/reports/${reportId}`, {
      method: 'DELETE',
      headers: this.getAuthHeaders(),
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to delete report');
    }
    return data;
  },

  // Helper to get auth headers for future protected routes
  getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
  }
};
