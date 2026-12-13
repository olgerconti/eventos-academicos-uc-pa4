const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'API Gestión de Eventos Académicos - UC',
    version: '1.0.0',
    description: 'API RESTful en capas con MySQL 8 y Procedimientos Almacenados'
  },
  servers: [{ url: 'http://localhost:3000', description: 'Servidor Docker Local' }],
  paths: {
    '/api/eventos': {
      get: {
        summary: 'Listar o buscar eventos (?q=)',
        tags: ['Eventos'],
        parameters: [{ name: 'q', in: 'query', schema: { type: 'string' } }],
        responses: { 200: { description: 'Lista de eventos con conteo de inscritos' } }
      },
      post: {
        summary: 'Crear nuevo evento',
        tags: ['Eventos'],
        responses: { 201: { description: 'Evento creado' }, 400: { description: 'Datos inválidos' } }
      }
    },
    '/api/eventos/{id}': {
      get: { summary: 'Obtener evento por ID', tags: ['Eventos'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Detalle del evento' }, 404: { description: 'No encontrado' } } },
      put: { summary: 'Actualizar evento', tags: ['Eventos'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Evento actualizado' } } },
      delete: { summary: 'Eliminar evento', tags: ['Eventos'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], responses: { 204: { description: 'Evento eliminado' } } }
    },
    '/api/eventos/{id}/inscritos': {
      get: { summary: 'Listar participantes inscritos en un evento', tags: ['Inscripciones'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Lista de inscritos' } } }
    },
    '/api/participantes': {
      get: { summary: 'Listar participantes', tags: ['Participantes'], responses: { 200: { description: 'Lista de participantes' } } },
      post: { summary: 'Registrar participante', tags: ['Participantes'], responses: { 201: { description: 'Participante creado' }, 409: { description: 'Correo o código duplicado' } } }
    },
    '/api/inscripciones': {
      post: { summary: 'Inscribir participante mediante Stored Procedure', tags: ['Inscripciones'], responses: { 201: { description: 'Inscripción registrada' }, 409: { description: 'Cupo lleno o ya inscrito' } } }
    },
    '/api/inscripciones/{id}': {
      delete: { summary: 'Anular inscripción', tags: ['Inscripciones'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], responses: { 204: { description: 'Inscripción anulada' } } }
    }
  }
};

module.exports = swaggerDocument;