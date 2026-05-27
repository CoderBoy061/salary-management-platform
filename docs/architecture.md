# Architecture

## High-level design
```text
Netlify (React + Redux Toolkit)
      |
      | HTTPS (REST /api/*)
      v
Render (Node.js + Express + TypeScript)
      |
      | Sequelize ORM
      v
Neon PostgreSQL
```

## Backend structure (MVC)
- Models: Zod validation + Sequelize entities
- Repositories: DB access and query optimization
- Services: business rules and insight calculations
- Controllers/Routes: request handling and response shaping

## Frontend structure
- RTK store (actions/slice/reducer/store)
- API service layer
- Ant Design UI components
- Modal-based employee form and server-driven table

## Key API endpoints
- `GET /api/employees?page=&pageSize=&search=`
- `POST /api/employees`
- `PUT /api/employees/:id`
- `DELETE /api/employees/:id`
- `GET /api/employees/insights/country/:country`
- `GET /api/employees/insights/job-title?country=&jobTitle=`
- `GET /api/employees/insights/country-distribution`
