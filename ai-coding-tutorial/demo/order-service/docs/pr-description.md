# Add idempotent order cancellation

## Problem

Orders could be created but had no state-aware cancellation capability. The repository also lacked a lookup contract, so an application use case could not load the current state.

## Solution

- add `PAID` and `CANCELLED` states;
- keep the cancellation invariant in `Order.cancel()`;
- add repository lookup and application orchestration;
- expose `POST /api/orders/{id}/cancel`;
- map missing orders to `404` and paid orders to `409`;
- cover domain, application, and HTTP behavior.

## Verification

- `mvn test`: 16 tests passed;
- real HTTP create returned `201`;
- first cancellation returned `200/CANCELLED`;
- repeated cancellation returned `200/CANCELLED`;
- missing UUID returned `404/ORDER_NOT_FOUND`.

## Risk and Limitations

- Storage remains process-local and is not durable.
- The sample does not model concurrent compare-and-set persistence.
- There is no public payment transition, authentication, remote PR, or deployment.

## Rollback

Return to tag `baseline` to restore the original create-only service.

