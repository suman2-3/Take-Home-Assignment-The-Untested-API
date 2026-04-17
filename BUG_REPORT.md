# Bug Report — Task Manager API

During test-driven validation of the Task Manager API, several issues were identified affecting filtering accuracy, pagination correctness, and data integrity during task updates. These issues were uncovered through failing unit tests and reflect logical inconsistencies in the service layer implementation.

---

## Bug 1: Status Filter Allows Partial Matches

- **Severity:** Medium
- **Impact:** Users may receive incorrect results when filtering tasks, leading to misleading UI states and unreliable API responses.

### Expected Behavior

Filtering tasks by status should return only exact matches.
Example: querying `"todo"` should only return tasks with status `"todo"`.

### Actual Behavior

The filter returns partial matches.
Example: querying `"do"` returns both `"todo"` and `"done"` tasks.

### How It Was Discovered

The unit test `filters by exact status (no partial match)` failed:

- Expected: `0` tasks
- Received: `2` tasks

### Root Cause

The implementation uses substring matching:

```js
t.status.includes(status);
```

### Resolution

Replaced substring matching with strict equality:

```js
t.status === status;
```

### Fix Status

✔ Fixed and verified via updated test results.

---

## Bug 2: Incorrect Pagination Logic

- **Severity:** High
- **Impact:** Incorrect pagination results in skipped or missing records, which can break frontend pagination logic and degrade user experience.

### Expected Behavior

Page 1 should return the first set of tasks.

### Actual Behavior

Page 1 skips initial records and starts from a later index.

### How It Was Discovered

The unit test `pagination page 1 returns first items` failed:

- Expected: `"Task 0"`
- Received: `"Task 2"`

### Root Cause

Offset calculation incorrectly assumes zero-based page indexing:

```js
const offset = page * limit;
```

### Resolution

Corrected offset calculation:

```js
const offset = (page - 1) * limit;
```

### Fix Status

✔ Fixed and verified through passing test cases.

---

## Bug 3: Completing a Task Mutates Priority

- **Severity:** Medium
- **Impact:** Violates data integrity by modifying unrelated fields, which may cause unintended side effects in business logic and UI rendering.

### Expected Behavior

Marking a task as complete should:

- Update `status` → `"done"`
- Set `completedAt`

All other fields (including `priority`) should remain unchanged.

### Actual Behavior

The task’s priority is forcibly reset to `"medium"` upon completion.

### How It Was Discovered

The unit test `complete task should not change priority` failed:

- Expected: `"high"`
- Received: `"medium"`

### Root Cause

The `completeTask` function explicitly overrides the priority field:

```js
priority: "medium";
```

### Resolution

Removed the priority override to preserve existing task attributes.

### Fix Status

✔ Fixed and validated through test updates.

---

## Fix Summary

- ✔ Resolved pagination logic by correcting offset calculation.
- ✔ Fixed status filtering to ensure exact matching.
- ✔ Removed unintended mutation of priority during task completion.
- ✔ Verified all fixes through updated and passing test suites.

---

## Additional Enhancements

As part of the improvement process, the following enhancements were implemented:

- Added `assignee` field to task model
- Introduced `PATCH /tasks/:id/assign` endpoint
- Implemented validation for assignment (empty and invalid values)
- Added comprehensive unit and integration tests for new feature

---

## Recommendations & Next Steps

1. Strengthen input validation for all endpoints (e.g., enums for `status`, `priority`)
2. Add boundary tests for pagination:
   - page = 0
   - very large page values

3. Introduce centralized error handling middleware
4. Consider supporting reassignment logic with proper constraints
5. Add sorting and filtering combinations (e.g., status + pagination)

---

## Conclusion

The identified issues highlight gaps in filtering logic, pagination handling, and data integrity enforcement. These bugs were effectively uncovered using a test-driven approach, demonstrating the importance of automated testing in ensuring API reliability.

With the applied fixes and enhancements, the system is now significantly more robust, predictable, and closer to production readiness.
