const pool = require('../config/db');

class ParticipantesRepository {
  async findAll() {
    const [rows] = await pool.query('SELECT * FROM participantes ORDER BY id DESC');
    return rows;
  }

  async create({ nombre, correo, codigo_universitario, rol }) {
    const [result] = await pool.query(
      'INSERT INTO participantes (nombre, correo, codigo_universitario, rol) VALUES (?, ?, ?, ?)',
      [nombre, correo, codigo_universitario, rol || 'Estudiante']
    );
    const [rows] = await pool.query('SELECT * FROM participantes WHERE id = ?', [result.insertId]);
    return rows[0];
  }

  async update(id, { nombre, correo, codigo_universitario, rol }) {
    const [result] = await pool.query(
      'UPDATE participantes SET nombre = ?, correo = ?, codigo_universitario = ?, rol = ? WHERE id = ?',
      [nombre, correo, codigo_universitario, rol || 'Estudiante', id]
    );
    if (result.affectedRows === 0) return null;
    const [rows] = await pool.query('SELECT * FROM participantes WHERE id = ?', [id]);
    return rows[0];
  }

  async delete(id) {
    const [result] = await pool.query('DELETE FROM participantes WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = new ParticipantesRepository();