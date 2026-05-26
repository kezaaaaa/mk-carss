const pool = require('../config/db');

async function getAll(req, res) {
  try {
    const [rows] = await pool.query(
      'SELECT PostID, PostName FROM mk_post ORDER BY PostName'
    );
    res.json(rows);
  } catch (error) {
    console.error('getAll posts:', error);
    res.status(500).json({ message: 'Failed to fetch posts.' });
  }
}

module.exports = { getAll };
