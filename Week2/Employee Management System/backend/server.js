const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Basic input validation helper
function validateEmployee({ name, department, role, salary, join_date }) {
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return 'Name is required (at least 2 characters).';
  }
  if (!department || department.trim().length < 2) {
    return 'Department is required.';
  }
  if (!role || role.trim().length < 2) {
    return 'Role is required.';
  }
  const numericSalary = Number(salary);
  if (Number.isNaN(numericSalary) || numericSalary <= 0) {
    return 'Salary must be a positive number.';
  }
  if (!join_date || Number.isNaN(Date.parse(join_date))) {
    return 'A valid join date (YYYY-MM-DD) is required.';
  }
  return null;
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Employee CRUD API is running' });
});

// READ ALL — supports optional ?search= and ?sortBy=&order=
app.get('/api/employees', async (req, res) => {
  try {
    const search = (req.query.search || '').trim();
    const allowedSort = new Set(['id', 'name', 'department', 'role', 'salary', 'join_date']);
    const sortBy = allowedSort.has(req.query.sortBy) ? req.query.sortBy : 'id';
    const order = req.query.order === 'asc' ? 'ASC' : 'DESC';

    let sql = 'SELECT id, name, department, role, salary, DATE_FORMAT(join_date, "%Y-%m-%d") AS join_date FROM employees';
    const params = [];

    if (search) {
      sql += ' WHERE name LIKE ? OR department LIKE ? OR role LIKE ?';
      const pattern = `%${search}%`;
      params.push(pattern, pattern, pattern);
    }

    sql += ` ORDER BY ${sortBy} ${order}`;
    const [rows] = await pool.execute(sql, params);
    res.json(rows);
  } catch (err) {
    console.error('GET /api/employees error:', err);
    res.status(500).json({ error: 'Failed to fetch employees.' });
  }
});

// READ ONE
app.get('/api/employees/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, name, department, role, salary, DATE_FORMAT(join_date, "%Y-%m-%d") AS join_date FROM employees WHERE id = ?',
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Employee not found.' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error('GET /api/employees/:id error:', err);
    res.status(500).json({ error: 'Failed to fetch employee.' });
  }
});

// CREATE
app.post('/api/employees', async (req, res) => {
  const error = validateEmployee(req.body);
  if (error) return res.status(400).json({ error });

  const { name, department, role, salary, join_date } = req.body;
  try {
    const [result] = await pool.execute(
      'INSERT INTO employees (name, department, role, salary, join_date) VALUES (?, ?, ?, ?, ?)',
      [name.trim(), department.trim(), role.trim(), Number(salary), join_date]
    );
    res.status(201).json({
      id: result.insertId,
      name: name.trim(),
      department: department.trim(),
      role: role.trim(),
      salary: Number(salary),
      join_date
    });
  } catch (err) {
    console.error('POST /api/employees error:', err);
    res.status(500).json({ error: 'Failed to create employee.' });
  }
});

// UPDATE
app.put('/api/employees/:id', async (req, res) => {
  const error = validateEmployee(req.body);
  if (error) return res.status(400).json({ error });

  const { name, department, role, salary, join_date } = req.body;
  try {
    const [result] = await pool.execute(
      'UPDATE employees SET name = ?, department = ?, role = ?, salary = ?, join_date = ? WHERE id = ?',
      [name.trim(), department.trim(), role.trim(), Number(salary), join_date, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Employee not found.' });
    }
    res.json({
      id: Number(req.params.id),
      name: name.trim(),
      department: department.trim(),
      role: role.trim(),
      salary: Number(salary),
      join_date
    });
  } catch (err) {
    console.error('PUT /api/employees/:id error:', err);
    res.status(500).json({ error: 'Failed to update employee.' });
  }
});

// DELETE
app.delete('/api/employees/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM employees WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Employee not found.' });
    }
    res.json({ message: 'Employee deleted successfully.' });
  } catch (err) {
    console.error('DELETE /api/employees/:id error:', err);
    res.status(500).json({ error: 'Failed to delete employee.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});