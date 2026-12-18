# Task 2: CRUD Employee Management System

Full-stack employee record management app built with HTML/CSS/JavaScript, Node.js, Express, and MySQL.

## Features
- Create, Read, Update, and Delete (CRUD) employee records
- Live search by name, department, or role
- Clickable column sorting
- Pre-filled edit modal and delete confirmation dialog
- Client-side and server-side input validation

## Setup Instructions
1. Run `database/schema.sql` in MySQL to create the `weintern_hr` database and `employees` table.
2. In `backend/`, create `.env` with your MySQL credentials (`DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `PORT`).
3. Install dependencies and start the API:
   ```bash
   cd backend
   npm install
   node server.js