# Changelog

## [2.4.0] - 2026-12-10

### Added
- Pagination for `GET /todos` via `?page=` and `?limit=` (default limit 20, max 100) (#142)
- `dueDate` field on todos, ISO 8601 format (#138)
- `GET /health` now reports build version (#147)

### Changed
- **Breaking:** `POST /todos` now returns `400` when `title` is missing or longer than 200 characters (previously accepted) (#140)
- Upgraded Express from 4.19 to 4.21 (#145)

### Fixed
- `PATCH /todos/:id` could overwrite `id` and `createdAt` (#139)
- `DELETE /todos/:id` returned 500 for non-numeric ids (#136)
