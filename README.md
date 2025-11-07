# RESTful API with Express + Mongoose

## Overview
This project implements a simple RESTful API (CRUD) for managing user data using Node.js, Express, and Mongoose (MongoDB). It includes input validation, centralized error handling, and basic logging.

## Project structure
- `app.js` - Application entry point
- `src/models/User.js` - Mongoose user model
- `src/controllers/userController.js` - Controller functions (CRUD)
- `src/routes/users.js` - Express routes for `/api/users`
- `src/validators/userValidator.js` - Request validators
- `.env.example` - Example environment variables

## Requirements
- Node.js (>=16)
- MongoDB (local or remote)

## Setup (run in VS Code terminal)
1. Clone or unzip this project.
2. Run `npm install` to install dependencies.
3. Copy `.env.example` to `.env` and set `MONGO_URI` (e.g., a local MongoDB URL or MongoDB Atlas).
4. Start the server:
   - Development: `npm run dev` (requires nodemon)
   - Production: `npm start`
5. API base: `http://localhost:3000/api/users` (port set in .env)

## Endpoints (JSON)
- `GET /api/users` - list users (supports `?page=` and `?limit=`)
- `GET /api/users/:id` - get user by id
- `POST /api/users` - create user
- `PUT /api/users/:id` - update user
- `DELETE /api/users/:id` - delete user

## Example user JSON
```json
{
  "name": "Alice",
  "email": "alice@example.com",
  "age": 28,
  "position": "Developer"
}
```

## Notes
- Uses `express-validator` for input validation.
- Proper HTTP status codes and JSON error responses are returned.
- Feel free to extend models, add authentication, or integrate tests.
"# rest_api" 
