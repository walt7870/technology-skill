# Verification Evidence

> Verified: 2026-07-20, local-only

## Reproducible Nodes

| Tag | Commit | Meaning |
| --- | --- | --- |
| `baseline` | `e081137` | Original create-only service; 8 tests pass |
| `failing-tests` | `4328c1f` | Cancellation specification added; test compilation fails on missing production behavior |
| `initial-implementation` | `9e4a379` | Cancellation behavior implemented in the service; 13 tests pass |
| `review-correction` | `0d3a019` | State invariant moved to `Order.cancel()`; 16 tests pass |
| `final` | tag | Documentation and final evidence |

## Automated Tests

`mvn test` completed with `BUILD SUCCESS`: 16 tests, 0 failures, 0 errors, 0 skipped.

## Real HTTP Path

The application was started on local port `18081` and exercised with actual HTTP requests:

| Action | Observed result |
| --- | --- |
| Create order | `201`, `Location: /api/orders/{uuid}`, status `CREATED` |
| First cancellation | `200`, status `CANCELLED` |
| Repeated cancellation | `200`, status `CANCELLED` |
| Missing order | `404`, code `ORDER_NOT_FOUND` |

## Evidence Boundary

No remote repository, pull request, deployment, persistent database, authentication, paid-order HTTP path, or production traffic was tested.

