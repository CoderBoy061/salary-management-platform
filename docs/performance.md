# Performance Considerations

## Seeding (10,000 records)
- Preloads name dictionaries once from text files
- Uses batched `bulkCreate` writes (batch size 1000)
- Avoids per-row insert overhead

## Query performance
- Added indexes on:
  - `country`
  - `(jobTitle, country)`
  - `fullName`
  - `email`
- Employee list endpoint uses limit/offset pagination and search
- List sorted by `updatedAt DESC` for relevance

## Frontend performance
- Server-side pagination prevents large payload rendering
- Debounced search reduces request bursts while typing
- Separate list and submit loading states for clearer UX

## Complexity notes
- Country insights median requires sorting salary values in-memory for that country subset: O(n log n)
- DB-level aggregations used where possible to keep compute close to data
