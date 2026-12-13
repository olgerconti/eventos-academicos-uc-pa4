import api from './api';

export const inscripcionesService = {
  listarPorEvento: async (eventoId) => {
    const { data } = await api.get(`/eventos/${eventoId}/inscritos`);
    return data;
  },
  inscribir: async (evento_id, participante_id) => {
    const { data } = await api.post('/inscripciones', { evento_id, participante_id });
    return data;
  },
  anular: async (inscripcionId) => {
    await api.delete(`/inscripciones/${inscripcionId}`);
  }
};