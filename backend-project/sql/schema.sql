-- MK CARS - Human Resource Management Database
-- Database: mk_cars

CREATE DATABASE IF NOT EXISTS mk_cars;
USE mk_cars;

-- Posts / job titles lookup
CREATE TABLE IF NOT EXISTS mk_post (
  PostID INT AUTO_INCREMENT PRIMARY KEY,
  PostName VARCHAR(100) NOT NULL UNIQUE
);

-- Employees
CREATE TABLE IF NOT EXISTS mk_employees (
  EmployeeID INT AUTO_INCREMENT PRIMARY KEY,
  PostID INT NOT NULL,
  FirstName VARCHAR(80) NOT NULL,
  LastName VARCHAR(80) NOT NULL,
  Gender ENUM('Male', 'Female', 'Other') NOT NULL,
  DateOfBirth DATE NOT NULL,
  Email VARCHAR(120) NOT NULL UNIQUE,
  PhoneNumber VARCHAR(20) NOT NULL,
  Position VARCHAR(100) NOT NULL,
  HireDate DATE NOT NULL,
  Salary DECIMAL(12, 2) NOT NULL,
  Status ENUM('Active', 'Inactive', 'On Leave') NOT NULL DEFAULT 'Active',
  Department VARCHAR(100) NOT NULL,
  Address VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_employee_post FOREIGN KEY (PostID) REFERENCES mk_post(PostID) ON DELETE RESTRICT ON UPDATE CASCADE
);

-- System users (linked to employees for HR managers)
CREATE TABLE IF NOT EXISTS mk_user (
  UserID INT AUTO_INCREMENT PRIMARY KEY,
  EmployeeID INT NOT NULL UNIQUE,
  UserName VARCHAR(60) NOT NULL UNIQUE,
  Password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_user_employee FOREIGN KEY (EmployeeID) REFERENCES mk_employees(EmployeeID) ON DELETE CASCADE ON UPDATE CASCADE
);

-- Seed posts
INSERT INTO mk_post (PostName) VALUES
  ('HR Manager'),
  ('Sales Representative'),
  ('Stock Controller'),
  ('Accountant'),
  ('IT Support')
ON DUPLICATE KEY UPDATE PostName = VALUES(PostName);

-- Run `npm run seed` after schema import to create demo HR login (hrmanager / hr123456)
