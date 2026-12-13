const eventosRepo = require('../repositories/eventos.repository');

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

class EventosService {
  async listar(q) {
    return eventosRepo.findAll(q ? q.trim() : '');
  }

  async obtenerPorId(id) {
    const evento = await eventosRepo.findById(id);
    if (!evento) throw new HttpError(404, 'Evento no encontrado');
    return evento;
  }

  async crear(datos) {
    const { titulo, tipo, fecha, lugar, ponente, cupo } = datos;
    if (!titulo || !tipo || !fecha || !lugar || !ponente) {
      throw new HttpError(400, 'Todos los campos obligatorios deben completarse');
    }
    if (cupo !== undefined && Number(cupo) < 1) {
      throw new HttpError(400, 'El cupo debe ser mayor a 0');
    }
    return eventosRepo.create(datos);
  }

  async actualizar(id, datos) {
    const { titulo, tipo, fecha, lugar, ponente } = datos;
    if (!titulo || !tipo || !fecha || !lugar || !ponente) {
      throw new HttpError(400, 'Faltan campos obligatorios');
    }
    const actualizado = await eventosRepo.update(id, datos);
    if (!actualizado) throw new HttpError(404, 'Evento no encontrado');
    return actualizado;
  }

  async eliminar(id) {
    const eliminado = await eventosRepo.delete(id);
    if (!eliminado) throw new HttpError(404, 'Evento no encontrado');
  }
}

module.exports = { EventosService: new EventosService(), HttpError };