# Take-Home Assignment — The Untested API

> Submission completed using a test-driven approach with bug identification, fixes, and feature implementation.

A 2-day take-home assignment focused on reading unfamiliar code, writing tests, identifying bugs, and implementing a feature with confidence.

Read **[ASSIGNMENT.md](./ASSIGNMENT.md)** for the full brief.

---

## A note on AI tools

AI tools were used as a supporting aid, but all debugging decisions, test design, and implementation logic reflect my own understanding of the codebase.

---

## Getting Started

**Prerequisites:** Node.js 18+

```bash
cd task-api
npm install
npm start        # runs on http://localhost:3000
```

**Tests:**

```bash
npm test           # run test suite
npm run coverage   # run with coverage report
```

---

## Project Structure

```
task-api/
    src/
        app.js # Express app setup
        routes/tasks.js # Route handlers
        services/taskService.js # Business logic + in-memory data store
        utils/validators.js # Input validation helpers
    tests/
        taskService.test.js # Unit tests for service layer
        taskRoutes.test.js # Integration tests (Supertest)
    package.json
    jest.config.js
ASSIGNMENT.md
```

> The data store is in-memory and resets on server restart.

---

## API Reference

| Method | Path                | Description                                  |
| ------ | ------------------- | -------------------------------------------- |
| GET    | /tasks              | List tasks (supports filtering + pagination) |
| POST   | /tasks              | Create task                                  |
| PUT    | /tasks/:id          | Update task                                  |
| DELETE | /tasks/:id          | Delete task                                  |
| PATCH  | /tasks/:id/complete | Mark as complete                             |
| GET    | /tasks/stats        | Task statistics                              |
| PATCH  | /tasks/:id/assign   | Assign task to user                          |

---

## Submission Summary

This assignment was completed using a **test-driven methodology**:

- Wrote **unit tests** for the service layer
- Wrote **integration tests** using Supertest
- Achieved **~96% code coverage**
- Identified and documented multiple bugs
- Fixed critical issues and verified via tests
- Implemented the required feature with validation and edge case handling

---

## Bug Report

All identified issues are documented in:

`BUG_REPORT.md`

Summary of key issues:

- Incorrect status filtering (partial match instead of exact)
- Pagination offset miscalculation
- Data integrity issue in task completion

All critical bugs have been fixed and validated through tests.

---

## Fixes Implemented

- Corrected pagination logic → `(page - 1) * limit`
- Fixed status filtering using strict equality
- Removed unintended mutation of `priority` in task completion

---

## Mandatory Feature: Assign Task

### Endpoint

```
PATCH /tasks/:id/assign
```

### Implementation Coverage

✔ Feature implemented in service + route layer
✔ Input validation handled
✔ Edge cases covered
✔ Unit + integration tests written

### Behavior

- Assigns a task to a user via `assignee` field
- Returns updated task
- Returns `404` if task not found
- Returns `400` for invalid input (empty or missing assignee)

---

## Design Decisions

- Assignment logic is implemented in the **service layer** for better separation of concerns
- Validation ensures:
  - `assignee` is a non-empty string
  - Input is trimmed to avoid invalid whitespace values

- API follows RESTful error handling (400 / 404 responses)
- Tests are written to validate both **happy paths and edge cases**

---

## Test Coverage

- Unit tests for all service methods
- Integration tests for API endpoints
- Edge cases covered:
  - Invalid IDs
  - Empty / missing inputs
  - Input normalization (trimming)

Coverage summary:

- Statements: ~96%
- Branches: ~87%
- Functions: 100%
- Lines: 100%

---

## Submission Notes

### What I would test next

- Pagination edge cases (invalid page/limit values, large pages)
- Combined filters (status + pagination)
- Concurrent updates to tasks
- More extensive validation scenarios

### What surprised me

- Status filtering allowed partial matches due to `.includes()`
- Task completion logic modified unrelated fields (priority)

### Questions before production

- Should reassignment of tasks be allowed?
- What are the strict validation rules for task fields?
- Should partial updates (`PATCH`) be supported instead of full `PUT`?
- How should concurrent updates be handled?

---

## Observations

- Some logical bugs were subtle and only surfaced through testing
- Lack of strict validation could lead to inconsistent data
- Test-driven development significantly improved confidence in fixes

---

## Conclusion

This assignment demonstrates the ability to:

- Understand and work with an unfamiliar codebase
- Identify and fix real-world bugs using tests
- Implement features with proper validation and edge case handling
- Ensure reliability through strong test coverage

The system is now more robust, predictable, and closer to production readiness.
