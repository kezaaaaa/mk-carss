const pool = require('../config/db');

async function departmentSummary(req, res) {
  try {
    const [rows] = await pool.query(
      `SELECT
          Department,
          COUNT(*) AS total,
          SUM(CASE WHEN Status = 'Active' THEN 1 ELSE 0 END) AS active,
          SUM(CASE WHEN Status = 'Inactive' THEN 1 ELSE 0 END) AS inactive,
          SUM(CASE WHEN Status = 'On Leave' THEN 1 ELSE 0 END) AS onLeave
        FROM mk_employees
        GROUP BY Department
        ORDER BY Department`
    );
    res.json(rows);
  } catch (error) {
    console.error('departmentSummary:', error);
    res.status(500).json({ message: 'Failed to build department report.' });
  }
}

async function departmentDetails(req, res) {
  try {
    const { department } = req.params;
    const [rows] = await pool.query(
      `SELECT
          Department,
          COUNT(*) AS total,
          SUM(CASE WHEN Status = 'Active' THEN 1 ELSE 0 END) AS active,
          SUM(CASE WHEN Status = 'Inactive' THEN 1 ELSE 0 END) AS inactive,
          SUM(CASE WHEN Status = 'On Leave' THEN 1 ELSE 0 END) AS onLeave
        FROM mk_employees
        WHERE Department = ?
        GROUP BY Department`,
      [department]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Department not found.' });
    }

    return res.json(rows[0]);
  } catch (error) {
    console.error('departmentDetails:', error);
    res.status(500).json({ message: 'Failed to build department details report.' });
  }
}

module.exports = { departmentSummary, departmentDetails };

