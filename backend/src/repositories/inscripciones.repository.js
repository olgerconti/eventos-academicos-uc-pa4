const pool = require('../config/db');

class InscripcionesRepository {
  async findByEventoId(eventoId) {
    const [rows] = await pool.query(
      `SELECT i.id AS inscripcion_id, i.fecha_inscripcion, p.id AS participante_id,
              p.nombre, p.correo, p.codigo_universitario, p.rol
       FROM inscripciones i
       INNER JOIN participantes p ON i.participante_id = p.id
       WHERE i.evento_id = ?
       ORDER BY i.fecha_inscripcion DESC`,
      [eventoId]
    );
    return rows;
  }

  async inscribirConSP(eventoId, participanteId) {
    const [results] = await pool.query('CALL sp_inscribir_participante(?, ?)', [eventoId, participanteId]);
    return results[0][0];
  }

  async delete(id) {
    const [result] = await pool.query('DELETE FROM inscripciones WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = new InscripcionesRepository();