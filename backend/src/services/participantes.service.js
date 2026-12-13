const participantesRepo = require('../repositories/participantes.repository');
const { HttpError } = require('./eventos.service');

class ParticipantesService {
  async listar() {
    return participantesRepo.findAll();
  }

  async registrar(datos) {
    const { nombre, correo, codigo_universitario } = datos;
    if (!nombre || !correo || !codigo_universitario) {
      throw new HttpError(400, 'Nombre, correo y código universitario son obligatorios');
    }
    try {
      return await participantesRepo.create(datos);
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new HttpError(409, 'Ya existe un participante registrado con ese correo o código');
      }
      throw error;
    }
  }

  async actualizar(id, datos) {
    const { nombre, correo, codigo_universitario } = datos;
    if (!nombre || !correo || !codigo_universitario) {
      throw new HttpError(400, 'Nombre, correo y código universitario son obligatorios');
    }
    try {
      const actualizado = await participantesRepo.update(id, datos);
      if (!actualizado) throw new HttpError(404, 'Participante no encontrado');
      return actualizado;
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new HttpError(409, 'Ya existe otro participante con ese correo o código');
      }
      throw error;
    }
  }

  async eliminar(id) {
    const eliminado = await participantesRepo.delete(id);
    if (!eliminado) throw new HttpError(404, 'Participante no encontrado');
  }
}

module.exports = new ParticipantesService();