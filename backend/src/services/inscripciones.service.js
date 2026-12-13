const inscripcionesRepo = require('../repositories/inscripciones.repository');
const { HttpError } = require('./eventos.service');

class InscripcionesService {
  async listarInscritosPorEvento(eventoId) {
    return inscripcionesRepo.findByEventoId(eventoId);
  }

  async inscribir({ evento_id, participante_id }) {
    if (!evento_id || !participante_id) {
      throw new HttpError(400, 'Debe seleccionar un evento y un participante');
    }
    try {
      return await inscripcionesRepo.inscribirConSP(evento_id, participante_id);
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new HttpError(409, 'El participante ya está inscrito en este evento');
      }
      if (error.sqlState === '45000') {
        if (error.message === 'EVENTO_NO_ENCONTRADO') throw new HttpError(404, 'Evento no encontrado');
        if (error.message === 'PARTICIPANTE_NO_ENCONTRADO') throw new HttpError(404, 'Participante no encontrado');
        if (error.message === 'CUPO_LLENO') throw new HttpError(409, 'El evento ya alcanzó su cupo máximo');
      }
      throw error;
    }
  }

  async anular(id) {
    const eliminado = await inscripcionesRepo.delete(id);
    if (!eliminado) throw new HttpError(404, 'Inscripción no encontrada');
  }
}

module.exports = new InscripcionesService();