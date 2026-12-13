const pool = require('../config/db');

class EventosRepository {
  async findAll(queryText) {
    let sql = `
      SELECT e.*, COUNT(i.id) AS total_inscritos
      FROM eventos e
      LEFT JOIN inscripciones i ON e.id = i.evento_id
    `;
    const params = [];

    if (queryText) {
      sql += ` WHERE e.titulo LIKE ? OR e.tipo LIKE ? OR e.ponente LIKE ? OR e.lugar LIKE ?`;
      const like = `%${queryText}%`;
      params.push(like, like, like, like);
    }

    sql += ` GROUP BY e.id ORDER BY e.fecha ASC`;
    const [rows] = await pool.query(sql, params);
    return rows;
  }

  async findById(id) {
    const [rows] = await pool.query(
      `SELECT e.*, COUNT(i.id) AS total_inscritos
       FROM eventos e
       LEFT JOIN inscripciones i ON e.id = i.evento_id
       WHERE e.id = ?
       GROUP BY e.id`,
      [id]
    );
    return rows[0] || null;
  }

  async create({ titulo, tipo, fecha, lugar, ponente, descripcion, cupo }) {
    const [result] = await pool.query(
      'INSERT INTO eventos (titulo, tipo, fecha, lugar, ponente, descripcion, cupo) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [titulo, tipo, fecha, lugar, ponente, descripcion || '', Number(cupo) || 50]
    );
    return this.findById(result.insertId);
  }

  async update(id, { titulo, tipo, fecha, lugar, ponente, descripcion, cupo }) {
    const [result] = await pool.query(
      'UPDATE eventos SET titulo = ?, tipo = ?, fecha = ?, lugar = ?, ponente = ?, descripcion = ?, cupo = ? WHERE id = ?',
      [titulo, tipo, fecha, lugar, ponente, descripcion || '', Number(cupo) || 50, id]
    );
    if (result.affectedRows === 0) return null;
    return this.findById(id);
  }

  async delete(id) {
    const [result] = await pool.query('DELETE FROM eventos WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = new EventosRepository();