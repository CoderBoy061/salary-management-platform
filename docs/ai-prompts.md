# AI Prompts and Usage Notes

This project was developed with AI-assisted iteration while preserving engineering validation through tests and manual review.

## Typical prompt categories used
- Scaffold tasks: create backend/frontend structure and scripts
- Refactor tasks: migrate data layer and state management patterns
- Validation tasks: generate/adjust tests and verify behavior
- Deployment tasks: configure Render + Netlify + Neon settings

## Guardrails used
- Keep API behavior explicit and testable
- Verify generated code through build/tests and runtime checks
- Prefer small iterative changes to maintain reviewability
- Preserve deterministic behavior in seed and insights logic

## Human validation points
- Data model relevance for HR workflows
- Pagination/search behavior under large records
- Deployment and environment variable correctness
- UX polish for form flows and loading states
