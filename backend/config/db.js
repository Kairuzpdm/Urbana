const mysql = require('mysql2');

// Crear la piscina de conexiones para optimizar el acceso concurrente
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'logistica_urbana',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Convertir las consultas para que usen promesas
const promisePool = pool.promise();

module.exports = promisePool;
