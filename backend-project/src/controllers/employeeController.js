const pool = require('../config/db');

const EMPLOYEE_FIELDS = `
  e.EmployeeID, e.PostID, e.FirstName, e.LastName, e.Gender, e.DateOfBirth,
  e.Email, e.PhoneNumber, e.Position, e.HireDate, e.Salary, e.Status,
  e.Department, e.Address, p.PostName
`;

async function getAll(req, res) {
  try {
    const [rows] = await pool.query(
      `SELECT ${EMPLOYEE_FIELDS}
       FROM mk_employees e
       INNER JOIN mk_post p ON e.PostID = p.PostID
       ORDER BY e.EmployeeID DESC`
    );
    res.json(rows);
  } catch (error) {
    console.error('getAll employees:', error);
    res.status(500).json({ message: 'Failed to fetch employees.' });
  }
}

async function getById(req, res) {
  try {
    const [rows] = await pool.query(
      `SELECT ${EMPLOYEE_FIELDS}
       FROM mk_employees e
       INNER JOIN mk_post p ON e.PostID = p.PostID
       WHERE e.EmployeeID = ?`,
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Employee not found.' });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error('getById employee:', error);
    res.status(500).json({ message: 'Failed to fetch employee.' });
  }
}

async function create(req, res) {
  try {
    const {
      PostID, FirstName, LastName, Gender, DateOfBirth, Email, PhoneNumber,
      Position, HireDate, Salary, Status, Department, Address,
    } = req.body;

    const [result] = await pool.query(
      `INSERT INTO mk_employees
       (PostID, FirstName, LastName, Gender, DateOfBirth, Email, PhoneNumber,
        Position, HireDate, Salary, Status, Department, Address)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        PostID, FirstName, LastName, Gender, DateOfBirth, Email, PhoneNumber,
        Position, HireDate, Salary, Status || 'Active', Department, Address,
      ]
    );

    const [rows] = await pool.query(
      `SELECT ${EMPLOYEE_FIELDS}
       FROM mk_employees e
       INNER JOIN mk_post p ON e.PostID = p.PostID
       WHERE e.EmployeeID = ?`,
      [result.insertId]
    );

    res.status(201).json(rows[0]);
  } catch (error) {
    console.error('create employee:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Email already exists.' });
    }
    if (error.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ message: 'Invalid PostID.' });
    }
    res.status(500).json({ message: 'Failed to create employee.' });
  }
}

async function update(req, res) {
  try {
    const { id } = req.params;
    const {
      PostID, FirstName, LastName, Gender, DateOfBirth, Email, PhoneNumber,
      Position, HireDate, Salary, Status, Department, Address,
    } = req.body;

    const [result] = await pool.query(
      `UPDATE mk_employees SET
        PostID = ?, FirstName = ?, LastName = ?, Gender = ?, DateOfBirth = ?,
        Email = ?, PhoneNumber = ?, Position = ?, HireDate = ?, Salary = ?,
        Status = ?, Department = ?, Address = ?
       WHERE EmployeeID = ?`,
      [
        PostID, FirstName, LastName, Gender, DateOfBirth, Email, PhoneNumber,
        Position, HireDate, Salary, Status, Department, Address, id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Employee not found.' });
    }

    const [rows] = await pool.query(
      `SELECT ${EMPLOYEE_FIELDS}
       FROM mk_employees e
       INNER JOIN mk_post p ON e.PostID = p.PostID
       WHERE e.EmployeeID = ?`,
      [id]
    );

    res.json(rows[0]);
  } catch (error) {
    console.error('update employee:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Email already exists.' });
    }
    res.status(500).json({ message: 'Failed to update employee.' });
  }
}

async function remove(req, res) {
  try {
    const [result] = await pool.query(
      'DELETE FROM mk_employees WHERE EmployeeID = ?',
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Employee not found.' });
    }

    res.json({ message: 'Employee deleted successfully.' });
  } catch (error) {
    console.error('delete employee:', error);
    res.status(500).json({ message: 'Failed to delete employee.' });
  }
}

module.exports = { getAll, getById, create, update, remove };
