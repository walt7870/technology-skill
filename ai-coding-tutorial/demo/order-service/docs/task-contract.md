# Task Contract: Cancel an Order

## Goal

Add an HTTP capability that cancels an existing order while preserving the original create-order API.

## Background

The baseline only creates orders in `CREATED` state. The repository can save but cannot retrieve an order, so a cancellation use case cannot inspect current state.

## Scope

- Add `PAID` and `CANCELLED` states.
- Add repository lookup by UUID.
- Add an application cancellation use case.
- Add `POST /api/orders/{id}/cancel`.
- Add unit, domain, and MockMvc tests.

## Non-goals

- No database or schema migration.
- No payment endpoint or authentication.
- No change to the create-order request or response shape.
- No remote deployment.

## Acceptance Criteria

1. Given a `CREATED` order, cancellation returns `200` with `CANCELLED` and persists the new state.
2. Given a `CANCELLED` order, repeated cancellation returns `200` with the same state and no additional save.
3. Given a `PAID` order, cancellation returns `409` with code `ORDER_CANNOT_BE_CANCELLED`.
4. Given an unknown UUID, cancellation returns `404` with code `ORDER_NOT_FOUND`.
5. The original create-order and validation tests continue to pass.

## Verification

```bash
mvn test
```

Then start the application on port `18081` and exercise create, cancellation, repeated cancellation, and not-found through HTTP.

