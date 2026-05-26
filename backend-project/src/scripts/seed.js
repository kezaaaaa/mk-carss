const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });

async function seed() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
  });

  const schemaPath = require('path').join(__dirname, '../../sql/schema.sql');
  const fs = require('fs');
  const schema = fs.readFileSync(schemaPath, 'utf8');
  await connection.query(schema);

  await connection.changeUser({ database: 'mk_cars' });

  const passwordHash = await bcrypt.hash('hr123456', 10);

  const [existing] = await connection.query(
    'SELECT UserID FROM mk_user WHERE UserName = ?',
    ['hrmanager']
  );

  if (existing.length === 0) {
    const [empRows] = await connection.query(
      'SELECT EmployeeID FROM mk_employees WHERE Email = ?',
      ['hr.manager@mkcars.rw']
    );

    let employeeId = empRows[0]?.EmployeeID;

    if (!employeeId) {
      const [insert] = await connection.query(
        `INSERT INTO mk_employees
         (PostID, FirstName, LastName, Gender, DateOfBirth, Email, PhoneNumber,
          Position, HireDate, Salary, Status, Department, Address)
         VALUES (1, 'Huguette', 'Manzi Keza', 'Female', '1995-03-15',
          'hr.manager@mkcars.rw', '+250788000001', 'HR Manager', '2020-01-10',
          850000.00, 'Active', 'Human Resources', 'HUYE District, Southern Province')`
      );
      employeeId = insert.insertId;
    }

    await connection.query(
      'INSERT INTO mk_user (EmployeeID, UserName, Password) VALUES (?, ?, ?)',
      [employeeId, 'hrmanager', passwordHash]
    );
    console.log('Created demo user: hrmanager / hr123456');
  } else {
    await connection.query(
      'UPDATE mk_user SET Password = ? WHERE UserName = ?',
      [passwordHash, 'hrmanager']
    );
    console.log('Updated demo user password: hrmanager / hr123456');
  }

  await connection.end();
  console.log('Database seeded successfully.');
}

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
