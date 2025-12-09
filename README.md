# Brainworks Assessment

## Setup & Run
- Install: `npm install`
- Seed demo data (optional): `npx ts-node src/scripts/seedDemoData.ts`
- Start server: `npm run dev` (default `http://localhost:4000`)
- API auth: mocked user `mock-user-1234567890` via `mockAuth` middleware.
- Postman: import `postman/Brainworks-MyList.postman_collection.json`; set `contentId`/`listId` from DB.

## Tests
- (If tests exist) `npm test` — none included in this starter; manual verification via Postman suggested.

## Design Notes (perf/scalability)
- Data modeling: separate `Movie`, `TVShow`, `User`, `MyList`; `MyList` keyed by `userId` with indexed `userId` for O(1) lookups.
- Payload minimalism: list items store `contentId` + `contentType` only, keeping documents small; details live in source collections.
- Pagination: `/my-list` supports `page/limit`; sorts by `addedAt` in-memory for small lists; can swap to aggregation for large datasets.
- Idempotent writes: upserts on seed and add-to-list prevent duplicates; `$pull`/delete operations use targeted filters.
- Environment ready: single Mongo connection helper; uses `dotenv`; defaults to local MongoDB for quick start.

## Assumptions
- Auth is mocked; production would use JWT/session and multi-tenant guards.
- MongoDB runs locally at `mongodb://localhost:27017/brainworks`.
- `contentId` refers to the `_id` in `Movie`/`TVShow`; `listId` is the `_id` of the user’s `MyList`.

