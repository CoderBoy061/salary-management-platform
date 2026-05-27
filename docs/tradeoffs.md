# Trade-offs

## ORM choice
- Selected Sequelize for relational modeling and easy PostgreSQL deployment.
- Trade-off: Prisma gives stronger generated types, but Sequelize offered simpler runtime migration for this project state.

## Database choice
- Primary target: Neon PostgreSQL for free hosted deployment and persistence.
- Local fallback: SQLite for quick local dev.
- Trade-off: maintaining dual dialect support adds minor config complexity.

## Pagination strategy
- Server-side pagination/search to avoid loading all records to browser.
- Trade-off: extra API parameters and UI state handling complexity.

## Search implementation
- Debounced realtime search for responsiveness.
- Trade-off: delayed request by debounce interval (~400ms) to reduce request volume.

## UI strategy
- Single-page management flow with modal-based create/edit.
- Trade-off: modal state coordination needed but results in cleaner first view.

## Logging
- Structured JSON logs using pino/pino-http for observability pipelines.
- Trade-off: more setup compared to console logging, but better production diagnostics.
