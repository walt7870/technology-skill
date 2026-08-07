# Implementation Plan

1. Extend unit and HTTP tests first and confirm that production types and methods are missing.
2. Add `PAID` and `CANCELLED` to `OrderStatus`.
3. Add `findById(UUID)` to `OrderRepository` and its in-memory implementation.
4. Add not-found and cannot-cancel exceptions with explicit HTTP mappings.
5. Implement `OrderService.cancel(UUID)` and the `POST /api/orders/{id}/cancel` adapter.
6. Run focused and full tests.
7. Review whether state rules belong in the application service or domain object.
8. Move the invariant to `Order.cancel()` and add direct domain tests.
9. Run the real HTTP path and record evidence and limitations.

