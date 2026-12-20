# Auth System API Endpoints

Base URL: `http://localhost:5001/api/auth`

## `POST /register`
- **Body:** `{ "username": "string", "email": "string", "password": "string (8+ chars)" }`
- **201 Created:** User created with `bcrypt` password hash.
- **400 Bad Request:** Invalid input fields.
- **409 Conflict:** Email already registered.

## `POST /login`
- **Body:** `{ "email": "string", "password": "string" }`
- **200 OK:** Returns `{ "token": "<jwt>", "user": { "id", "username", "email" } }`.
- **401 Unauthorized:** Invalid email or password.

## `GET /me` (Protected)
- **Headers:** `Authorization: Bearer <token>`
- **200 OK:** Returns decoded user payload.
- **401 Unauthorized:** Missing, malformed, or expired token.

## `POST /logout` (Protected)
- **Headers:** `Authorization: Bearer <token>`
- **200 OK:** Confirms logout; client clears stored token.