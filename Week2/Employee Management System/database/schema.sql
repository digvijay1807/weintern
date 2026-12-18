CREATE DATABASE IF NOT EXISTS weintern_hr;
USE weintern_hr;

CREATE TABLE IF NOT EXISTS employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  department VARCHAR(80) NOT NULL,
  role VARCHAR(80) NOT NULL,
  salary DECIMAL(10, 2) NOT NULL CHECK (salary >= 0),
  join_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed sample records for testing
INSERT INTO employees (name, department, role, salary, join_date) VALUES
  ('Aarav Mehta', 'Engineering', 'Software Engineer', 65000.00, '2025-04-12'),
  ('Priya Nair', 'HR', 'HR Executive', 48000.00, '2024-11-01'),
  ('Rohan Kulkarni', 'Operations', 'Business Analyst', 58000.00, '2026-01-15');