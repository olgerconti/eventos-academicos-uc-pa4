import api from './api';

export const eventosService = {
  listar: async (q = '') => {
    const { data } = await api.get('/eventos', { params: q ? { q } : {} });
    return data;
  },
  obtenerPorId: async (id) => {
    const { data } = await api.get(`/eventos/${id}`);
    return data;
  },
  crear: async (evento) => {
    const { data } = await api.post('/eventos', evento);
    return data;
  },
  actualizar: async (id, evento) => {
    const { data } = await api.put(`/eventos/${id}`, evento);
    return data;
  },
  eliminar: async (id) => {
    await api.delete(`/eventos/${id}`);
  }
};