# Entity Relationship Diagram (ERD) — MK CARS HR System

> **Note for submission:** Reproduce this diagram on plain paper using pencils as required by your instructor. This file is a digital reference.

## Entities and relationships

| Entity | Primary Key | Attributes |
|--------|-------------|------------|
| **mk_post** | PostID | PostName |
| **mk_employees** | EmployeeID | PostID (FK), FirstName, LastName, Gender, DateOfBirth, Email, PhoneNumber, Position, HireDate, Salary, Status, Department, Address |
| **mk_user** | UserID | EmployeeID (FK), UserName, Password |

## Relationship cardinalities

1. **mk_post → mk_employees** — One post can be assigned to many employees; each employee has exactly one post. *(1 : N)*
2. **mk_employees → mk_user** — One employee may have one system login account; each user belongs to exactly one employee. *(1 : 1)*

## Mermaid ERD (reference)

```mermaid
erDiagram
    mk_post ||--o{ mk_employees : "has"
    mk_employees ||--o| mk_user : "logs in as"

    mk_post {
        int PostID PK
        varchar PostName
    }

    mk_employees {
        int EmployeeID PK
        int PostID FK
        varchar FirstName
        varchar LastName
        enum Gender
        date DateOfBirth
        varchar Email
        varchar PhoneNumber
        varchar Position
        date HireDate
        decimal Salary
        enum Status
        varchar Department
        varchar Address
    }

    mk_user {
        int UserID PK
        int EmployeeID FK
        varchar UserName
        varchar Password
    }
```

## ASCII diagram (for paper sketch)

```
┌─────────────┐         ┌──────────────────┐         ┌─────────────┐
│   mk_post   │ 1     N │   mk_employees   │ 1     0..1│   mk_user   │
├─────────────┤─────────├──────────────────┤─────────├─────────────┤
│ PostID (PK) │         │ EmployeeID (PK)  │         │ UserID (PK) │
│ PostName    │         │ PostID (FK)      │         │ EmployeeID  │
└─────────────┘         │ FirstName        │         │ UserName    │
                        │ LastName         │         │ Password    │
                        │ ...              │         └─────────────┘
                        └──────────────────┘
```
