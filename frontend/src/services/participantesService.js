import api from './api';

export const participantesService = {
  listar: async () => {
    const { data } = await api.get('/participantes');
    return data;
  },
  registrar: async (participante) => {
    const { data } = await api.post('/participantes', participante);
    return data;
  },
  actualizar: async (id, participante) => {
    const { data } = await api.put(`/participantes/${id}`, participante);
    return data;
  },
  eliminar: async (id) => {
    await api.delete(`/participantes/${id}`);
  }
};