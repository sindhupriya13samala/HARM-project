const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  // Generic API call method
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Authentication methods
  async login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  // Health check
  async healthCheck() {
    try {
      const response = await fetch('http://localhost:5000/health');
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Health check failed:', error);
      throw error;
    }
  }

  // Test backend connection
  async testConnection() {
    try {
      const response = await fetch('http://localhost:5000');
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Backend connection test failed:', error);
      throw error;
    }
  }

  // Profile methods
  async getProfile() {
    return this.request('/profile', {
      method: 'GET',
    });
  }

  async updateProfile(profileData) {
    return this.request('/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  async uploadProfileImage(imageFile) {
    const formData = new FormData();
    formData.append('image', imageFile);

    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch('http://localhost:5000/api/profile/upload-image', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Image upload failed');
      }

      return data;
    } catch (error) {
      console.error('Image upload error:', error);
      throw error;
    }
  }

  // Appointments methods
  async getPatientAppointments() {
    return this.request('/appointments/patient', {
      method: 'GET',
    });
  }

  async getDoctorAppointments() {
    return this.request('/appointments/doctor', {
      method: 'GET',
    });
  }

  async getAllAppointments() {
    return this.request('/appointments/admin', {
      method: 'GET',
    });
  }

  async createAppointment(appointmentData) {
    return this.request('/appointments', {
      method: 'POST',
      body: JSON.stringify(appointmentData),
    });
  }

  async updateAppointmentStatus(appointmentId, status) {
    return this.request(`/appointments/${appointmentId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  async cancelAppointment(appointmentId) {
    return this.request(`/appointments/${appointmentId}/cancel`, {
      method: 'PUT',
    });
  }

  // Doctors methods
  async getDoctors() {
    return this.request('/doctors', {
      method: 'GET',
    });
  }

  async getDoctorById(doctorId) {
    return this.request(`/doctors/${doctorId}`, {
      method: 'GET',
    });
  }
}

export default new ApiService();
