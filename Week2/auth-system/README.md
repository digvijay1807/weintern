# Task 3: Authentication System

Standalone JWT authentication module built with Node.js, Express, MySQL (`mysql2`), `bcryptjs`, and `jsonwebtoken`.

## Setup
1. Execute `database/users.sql` in MySQL.
2. Copy `backend/.env.example` to `backend/.env` and fill in your DB password and `JWT_SECRET`.
3. Install dependencies and start the server:
   ```bash
   cd backend
   npm install
   node server.js