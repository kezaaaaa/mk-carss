const bcrypt = require('bcryptjs');
const pool = require('../config/db');

async function login(req, res) {
  try {
    const { userName, password } = req.body;

    if (!userName || !password) {
      return res.status(400).json({ message: 'Username and password are required.' });
    }

    const [rows] = await pool.query(
      `SELECT u.UserID, u.UserName, u.Password, u.EmployeeID,
              e.FirstName, e.LastName, e.Email, e.Department, e.Position
       FROM mk_user u
       INNER JOIN mk_employees e ON u.EmployeeID = e.EmployeeID
       WHERE u.UserName = ?`,
      [userName]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid username or password.' });
    }

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.Password);

    if (!valid) {
      return res.status(401).json({ message: 'Invalid username or password.' });
    }

    req.session.user = {
      userId: user.UserID,
      employeeId: user.EmployeeID,
      userName: user.UserName,
      firstName: user.FirstName,
      lastName: user.LastName,
      email: user.Email,
      department: user.Department,
      position: user.Position,
    };

    return res.json({
      message: 'Login successful.',
      user: req.session.user,
    });
  } catch (error) {
    console.error('Detailed Login Error:', error);
    return res.status(500).json({ message: 'Server error during login.' });
  }
}

function logout(req, res) {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: 'Could not log out.' });
    }
    res.clearCookie('mkcars.sid');
    return res.json({ message: 'Logged out successfully.' });
  });
}

function me(req, res) {
  if (req.session && req.session.user) {
    return res.json({ user: req.session.user });
  }
  return res.status(401).json({ message: 'Not authenticated.' });
}

module.exports = { login, logout, me };
