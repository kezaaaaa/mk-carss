const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'mk_cars',
  waitForConnections: true,
  connectionLimit: 10,
  dateStrings: true,
});

// Test connection
pool.getConnection()
  .then(conn => {
    console.log('Database connected successfully to:', process.env.DB_NAME || 'mk_cars');
    conn.release();
  })
  .catch(err => {
    console.error('Database connection failed:', err.message);
  });

module.exports = pool;
