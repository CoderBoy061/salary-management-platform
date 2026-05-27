# Backend README

## Architecture
MVC style:
- Models: zod schemas and Sequelize model mapping
- Controllers: HTTP handling
- Services: business logic and insights calculations
- Repositories: DB access through Sequelize

## Key Endpoints
- `POST /api/employees`
- `GET /api/employees`
- `PUT /api/employees/:id`
- `DELETE /api/employees/:id`
- `GET /api/employees/insights/country/:country`
- `GET /api/employees/insights/job-title?country=...&jobTitle=...`
- `GET /api/employees/insights/country-distribution`

