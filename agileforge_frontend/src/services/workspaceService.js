
import api from './api';

const workspaceService = {

  createWorkspace: async (workspaceData) => {
    return await api.post('/workspaces', workspaceData);
  },


  getAllWorkspaces: async () => {
    return await api.get('/workspaces');
  },


  getWorkspaceById: async (workspaceId) => {
    return await api.get(`/workspaces/${workspaceId}`);
  },


  getWorkspaceProjects: async (workspaceId) => {
    return await api.get(`/workspaces/${workspaceId}/projects`);
  },


  getWorkspaceMembers: async (workspaceId) => {
    return await api.get(`/workspaces/${workspaceId}/members`);
  },


  getWorkspaceStats: async (workspaceId) => {
    return await api.get(`/workspaces/${workspaceId}/stats`);
  },


  updateWorkspace: async (workspaceId, workspaceData) => {
    return await api.put(`/workspaces/${workspaceId}`, workspaceData);
  },


  deleteWorkspace: async (workspaceId) => {
    return await api.delete(`/workspaces/${workspaceId}`);
  },
};

export default workspaceService;