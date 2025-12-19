import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Resume API calls
export const resumeAPI = {
  // Create new resume
  create: async (resumeData, photoFile) => {
    const formData = new FormData();
    formData.append('resumeData', JSON.stringify(resumeData));
    if (photoFile) {
      formData.append('photo', photoFile);
    }
    
    const response = await api.post('/resume/create', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Update resume (creates new version)
  update: async (id, resumeData, photoFile) => {
    const formData = new FormData();
    formData.append('resumeData', JSON.stringify(resumeData));
    if (photoFile) {
      formData.append('photo', photoFile);
    }
    
    const response = await api.put(`/resume/update/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Get resume by ID
  getById: async (id) => {
    const response = await api.get(`/resume/${id}`);
    return response.data;
  },

  // Get all versions of a resume
  getVersions: async (id) => {
    const response = await api.get(`/resume/${id}/versions`);
    return response.data;
  },

  // Add comment to resume
  addComment: async (id, text) => {
    const response = await api.post(`/resume/${id}/comments`, { text });
    return response.data;
  },

  // Process voice input
  processVoice: async (voiceText) => {
    const response = await api.post('/resume/process-voice', { voiceText });
    return response.data;
  },
};

// Public API calls
export const publicAPI = {
  // Get public resume by public ID
  getByPublicId: async (publicId) => {
    const response = await api.get(`/public/${publicId}`);
    return response.data;
  },
};

// Health check
export const healthCheck = async () => {
  const response = await api.get('/health');
  return response.data;
};

export default api;