# Tasks REST API (JWT + RBAC)

A simple REST API built with Node.js + Express + MongoDB.

Features:
- User register/login with bcrypt password hashing
- JWT authentication
- Role-based access (user/admin)
- Tasks CRUD (user sees own tasks, admin sees all)
- Input validation + centralized error handling
- API versioning: /api/v1

---

## Tech stack
- Node.js, Express
- MongoDB, Mongoose
- JWT (jsonwebtoken)
- bcrypt
- Zod validation

---

## Project structure
```
src/
  models/        (User, Task)
  routes/        (auth.routes.js, task.routes.js, index.js)
  controllers/   (auth.controller.js, task.controller.js)
  middlewares/   (auth.js, role.js, errorHandler.js, validate.js)
  utils/         (jwt helpers)
  server.js      (Express app,bootstrap)
```

---

## Prerequisites
- Node.js 18+ (recommended)
- MongoDB running locally OR MongoDB Atlas connection string

---

## Setup (Local)

### 1) Clone & install
```bash
git clone <your-repo-url>
cd backend
npm install
```

### 2) Create .env
Create a `.env` file in the backend root:

```env
PORT=5001
MONGO_URI=mongodb+srv://satyawan:Satyawan%402000@satyam.bsd2r0o.mongodb.net/?retryWrites=true&w=majority&appName=satyam
JWT_SECRET=super_secret_key_change_me
JWT_EXPIRES_IN=30m
```

> Do not commit `.env` to GitHub.

### 3) Run the server
Dev:
```bash
npm run dev
```

Prod:
```bash
npm start
```

Server should run at:
- http://localhost:5001
- Health check: GET http://localhost:5001/health

---

## API Base URL
`/api/v1`

---

## Authentication
For protected routes, send header:

```
Authorization: Bearer <token>
```

Token is received from login/register response.

---

## API Endpoints

### Auth
- **POST** `/api/v1/auth/register`
  - Body:
    ```json
    { "name": "Test", "email": "test@gmail.com", "password": "123456" }
    ```
- **POST** `/api/v1/auth/login`
  - Body:
    ```json
    { "email": "test@gmail.com", "password": "123456" }
    ```

### Tasks (Protected)
- **GET** `/api/v1/tasks`
  - user: returns own tasks
  - admin: returns all tasks
- **POST** `/api/v1/tasks`
  - Body:
    ```json
    { "title": "Task 1", "description": "demo", "status": "pending" }
    ```
- **GET** `/api/v1/tasks/:id`
- **PUT** `/api/v1/tasks/:id`
  - Body (any fields):
    ```json
    { "title": "Updated title", "status": "done" }
    ```
- **DELETE** `/api/v1/tasks/:id`

---

## Postman documentation (Option B)
- Import the collection JSON from:
  `postman/Tasks-API.postman_collection.json`
- Set environment variables:
  - `baseUrl` = `http://localhost:5001/api/v1`
  - `token` = (auto-set after login, if tests script is added)

---

## Scalability note (short)
- Stateless JWT auth allows horizontal scaling by running multiple Node instances behind a load balancer.
- Add Redis caching for read-heavy endpoints (e.g., GET /tasks) with TTL and invalidate on writes.
- If the app grows, split by domain into services (auth service, tasks service) and use an API gateway.

---

## License
MIT