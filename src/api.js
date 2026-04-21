const API_URL = ''; // Proxied by Vite

class ApiClient {
  constructor() {
    this.token = localStorage.getItem('token');
    this.cache = new Map();
  }

  setToken(token) {
    this.token = token;
    this.cache.clear();
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  async request(endpoint, options = {}, useCache = false) {
    if (useCache && (!options.method || options.method === 'GET')) {
      const cached = this.cache.get(endpoint);
      if (cached && Date.now() - cached.timestamp < 60000) {
        return cached.data;
      }
    }

    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const config = {
      ...options,
      headers,
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    config.signal = controller.signal;

    let response;
    try {
      response = await fetch(`${API_URL}${endpoint}`, config);
      clearTimeout(timeoutId);
    } catch (err) {
      clearTimeout(timeoutId);
      if (err.name === 'AbortError') throw new Error('Server request timed out after 10 seconds. Is the python backend running?');
      throw err;
    }

    if (!response.ok) {
      const errorText = await response.text();
      let errorMsg = 'An error occurred';
      try {
        const errorData = JSON.parse(errorText);
        errorMsg = errorData.error || errorData.message || errorMsg;
      } catch {
        errorMsg = errorText || response.statusText;
      }
      throw new Error(errorMsg);
    }
    
    // Check if it's 204 No Content
    if (response.status === 204) {
      return null;
    }

    const data = await response.json();
    
    if (useCache && (!options.method || options.method === 'GET')) {
      this.cache.set(endpoint, { data, timestamp: Date.now() });
    }

    return data;
  }

  // Auth Methods
  login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  logout() {
    return this.request('/auth/logout', {
      method: 'POST',
    }).catch(err => console.error(err));
  }

  register(email, password, full_name) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, full_name }),
    });
  }

  // Me Methods
  async getMe() {
    const res = await this.request('/profile/me', {}, true);
    return res ? res[0] : null;
  }

  getMeAssignments() {
    return this.request('/assign/me', {}, true);
  }

  // Users Profiles Methods
  getUsers() {
    return this.request('/profile', {}, true);
  }

  async getUser(userId) {
    const res = await this.request(`/profile/${userId}`, {}, true);
    return res ? res[0] : null;
  }

  getUserAssignments(userId) {
    return this.request(`/assign?user_id=${userId}`, {}, true);
  }

  // Roles Methods
  getRoles() {
    return this.request('/role', {}, true);
  }

  async getRole(roleId) {
    const res = await this.request(`/role/${roleId}`, {}, true);
    return res ? res[0] : null;
  }

  createRole(roleData) {
    return this.request('/role', {
      method: 'POST',
      body: JSON.stringify(roleData),
    });
  }

  updateRole(roleId, roleData) {
    return this.request(`/role/${roleId}`, {
      method: 'PATCH',
      body: JSON.stringify(roleData),
    });
  }

  // Assignments Methods
  getAllAssignments() {
    return this.request('/assign', {}, true);
  }

  createAssignment(assignmentData) {
    return this.request('/assign', {
      method: 'POST',
      body: JSON.stringify(assignmentData),
    });
  }

  async getAssignment(assignmentId) {
    const res = await this.request(`/assign/${assignmentId}`);
    return res ? res[0] : null;
  }

  updateAssignment(assignmentId, assignmentData) {
    return this.request(`/assign/${assignmentId}`, {
      method: 'PATCH',
      body: JSON.stringify(assignmentData),
    });
  }

  endAssignment(assignmentId, endData) {
    return this.request(`/assign/${assignmentId}/end`, {
      method: 'PATCH',
      body: JSON.stringify(endData),
    });
  }
}

export const api = new ApiClient();
