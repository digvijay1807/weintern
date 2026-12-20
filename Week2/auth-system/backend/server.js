const express = require('express');
const cors = require('cors');
require('dotenv').config();
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'auth-system' });
});

app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
  console.log(`Auth server running on http://localhost:${PORT}`);
});