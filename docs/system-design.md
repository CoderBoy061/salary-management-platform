# System Design

## Product framing
Primary user: HR Manager for 10,000 employees.
Main jobs:
- Manage employee records quickly
- Compare salary distribution across countries and roles
- Spot compensation anomalies

## Functional scope
- CRUD employees
- Salary insights by country
- Avg salary by job title within country
- Country distribution (count and avg salary)

## Data model
Employee:
- id, fullName, email, jobTitle, country, salary, currency, department, dateOfJoining, createdAt, updatedAt

## Performance choices
- SQLite indexes on country and (jobTitle, country)
- Seed script preloads names once and writes in 1000-row batches
- Avoids per-row DB inserts

## API design
REST with `/api/employees` and `/api/employees/insights/*`.

## Complexity highlights
- Country insights: O(n log n) for median due to sort (n = employees in country)
- Aggregation endpoints rely on DB aggregation/grouping for scalability

## Testing strategy
- Backend unit tests for core insight logic + API health contract
- Frontend rendering test for shell behavior
- Deterministic tests, no network dependency

## Deployment plan
- Backend and frontend can be deployed independently
- SQLite suited for assessment/demo; production can swap to Postgres with Sequelize

