# Data Flow Diagram (DFD) — MK CARS HR System

> **Note for submission:** Reproduce Level 0 and Level 1 diagrams on plain paper using pencils.

## Level 0 — Context diagram

External entity: **HR Manager**

Central process: **MK CARS HR Web Application**

Data store: **MySQL Database (mk_cars)**

```mermaid
flowchart LR
    HR[HR Manager]
    APP[MK CARS HR Web App]
    DB[(MySQL mk_cars)]

    HR -->|Login credentials| APP
    HR -->|Employee CRUD requests| APP
    APP -->|Session / employee data| HR
    APP <-->|SQL queries| DB
```

## Level 1 — Main processes

| Process | Description | Data flows |
|---------|-------------|------------|
| **P1 Authentication** | Session-based login/logout | Credentials in → session cookie out |
| **P2 Employee Management** | Register, view, update, delete employees | Employee form data ↔ mk_employees |
| **P3 Post Lookup** | List job posts for dropdowns | PostID, PostName ↔ mk_post |
| **P4 User Account** | Link system users to employees | UserName, Password ↔ mk_user |

```mermaid
flowchart TB
    HR[HR Manager]
    subgraph Frontend["React Frontend (front-end)"]
        UI[UI Components]
        AX[Axios HTTP Client]
    end
    subgraph Backend["Node.js Express (backend-project)"]
        P1[P1: Auth + Session]
        P2[P2: Employee CRUD]
        P3[P3: Posts API]
    end
    subgraph Storage["MySQL"]
        E[(mk_employees)]
        P[(mk_post)]
        U[(mk_user)]
    end

    HR --> UI
    UI --> AX
    AX -->|REST JSON| P1
    AX -->|REST JSON| P2
    AX -->|REST JSON| P3
    P1 --> U
    P1 --> E
    P2 --> E
    P2 --> P
    P3 --> P
```

## Data flow summary

1. HR Manager opens React app → **Login page** sends `POST /api/auth/login` with username/password.
2. Express validates against **mk_user**, creates **express-session**, returns user profile.
3. Authenticated requests include session cookie; middleware checks session before CRUD.
4. **Employee list** — `GET /api/employees` joins mk_employees with mk_post.
5. **Create employee** — `POST /api/employees` inserts into mk_employees.
6. **Update / Delete** — `PUT` / `DELETE` by EmployeeID.
7. **Logout** — `POST /api/auth/logout` destroys session.
