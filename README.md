# Manzi_Keza_Huguette_MK_CARS_2025

**MK CARS** — Human Resource Management System (Integrated Situation: X Web Application)

Full-stack HR module for X Company (car sales, HUYE District, Southern Province): React frontend, Node.js/Express API, MySQL database, session-based authentication.

## Project structure

```
manzi-keza-huguette-MK-CARS-2025/
├── docs/
│   ├── ERD.md          # Entity Relationship Diagram (reference + Mermaid)
│   └── DFD.md          # Data Flow Diagram (reference + Mermaid)
├── backend-project/    # Node.js + Express + MySQL API
├── front-end/          # React + Vite + Tailwind CSS
└── README.md
```

> **Submission note:** Draw ERD and DFD on plain paper with pencils as required. Use `docs/ERD.md` and `docs/DFD.md` as guides.

## Features

- Session-based login (`express-session` + cookies)
- Employee CRUD (create, read, update, delete)
- Post/job title lookup (`mk_post`)
- Responsive UI with Tailwind CSS
- Axios API integration with credentials

## Database tables

| Table | Description |
|-------|-------------|
| `mk_post` | Job posts |
| `mk_employees` | Employee records |
| `mk_user` | System login accounts |

## Prerequisites

- Node.js 18+
- MySQL Server (XAMPP, WAMP, or standalone MySQL)

## Setup

### 1. MySQL database

1. Start MySQL.
2. Copy environment file and set your MySQL password:

```bash
cd backend-project
copy .env.example .env
```

Edit `.env`:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=mk_cars
```

3. Create tables and demo user:

```bash
npm run seed
```

Demo login: **hrmanager** / **hr123456**

### 2. Backend API

```bash
cd backend-project
npm install
npm run dev
```

API runs at: http://localhost:5000

### 3. Frontend

```bash
cd front-end
npm install
npm run dev
```

App runs at: http://localhost:5173

## API endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | No | Login (creates session) |
| POST | `/api/auth/logout` | Yes | Logout |
| GET | `/api/auth/me` | Session | Current user |
| GET | `/api/employees` | Yes | List employees |
| POST | `/api/employees` | Yes | Create employee |
| PUT | `/api/employees/:id` | Yes | Update employee |
| DELETE | `/api/employees/:id` | Yes | Delete employee |
| GET | `/api/posts` | Yes | List posts |

## Technologies

| Layer | Stack |
|-------|--------|
| Frontend | React, Vite, Tailwind CSS, Axios, React Router |
| Backend | Node.js, Express.js, express-session, bcryptjs |
| Database | MySQL (`mk_cars`) |

## Author

**Huguette Manzi Keza** — MK CARS 2025 Integrated Assessment
