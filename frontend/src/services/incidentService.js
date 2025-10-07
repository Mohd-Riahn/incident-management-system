import api from './api';

export const incidentService = {
  // Get all incidents
  getIncidents: async () => {
    const response = await api.get('/incidents');
    return response.data;
  },

  // Get single incident
  getIncident: async (id) => {
    const response = await api.get(`/incidents/${id}`);
    return response.data;
  },

  // Create incident
  createIncident: async (incidentData) => {
    const response = await api.post('/incidents', incidentData);
    return response.data;
  },

  // Update incident
  updateIncident: async (id, incidentData) => {
    const response = await api.put(`/incidents/${id}`, incidentData);
    return response.data;
  },

  // Delete incident
  deleteIncident: async (id) => {
    const response = await api.delete(`/incidents/${id}`);
    return response.data;
  }
};
