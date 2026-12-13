const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'eventos_uc',
  charset: 'utf8mb4',
  allowPublicKeyRetrieval: true,
  waitForConnections: true,
  connectionLimit: 10,
  dateStrings: true,
  queueLimit: 0
});

module.exports = pool;