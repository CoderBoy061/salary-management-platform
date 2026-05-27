# Planning Notes

## Problem framing
Primary user is an HR manager who needs:
- Fast employee management (CRUD)
- Reliable compensation visibility by country and role
- Smooth UX with large record sets

## Milestones
1. Define data model and API contracts
2. Implement backend CRUD + insights APIs
3. Seed 10,000 employees with deterministic script behavior
4. Build frontend management and insight UI
5. Add tests for core behavior
6. Add deployment and observability readiness

## Acceptance criteria checklist
- [x] Employee CRUD from UI
- [x] Salary insights by country (min/max/avg/median/count)
- [x] Average salary by job title in country
- [x] Additional metric: country workforce distribution
- [x] Seed script for 10,000 records from first/last name files
- [x] Backend + frontend tests
- [x] Deployable backend and frontend
- [x] Documentation artifacts for decision process
