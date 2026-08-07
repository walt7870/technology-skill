# Repository Guide

## Purpose

This repository is the reproducible Brownfield example for the AI coding blog and video series. It models order creation and cancellation with a small Spring Boot HTTP adapter, application service, domain record, repository port, and in-memory adapter.

## Architecture

- `order/web`: HTTP requests, responses, routes, and exception mapping.
- `order/application`: use-case orchestration and application-level not-found errors.
- `order/domain`: order state and state-transition invariants.
- `order/port`: storage contracts.
- `order/infrastructure`: in-memory storage implementation.

Dependencies point inward: web and infrastructure depend on application/domain contracts; the domain does not depend on Spring.

## Commands

```bash
mvn test
mvn spring-boot:run -Dspring-boot.run.arguments=--server.port=18081
```

## Change Rules

- Preserve the existing `POST /api/orders` behavior.
- Keep state transitions in `Order`; keep HTTP status mapping in `OrderExceptionHandler`.
- Do not add a database or a new dependency for this example.
- Add a failing behavior test before changing cancellation semantics.
- Do not weaken or delete an assertion to make a change pass.

## Verification

- Run focused domain or service tests while iterating.
- Run `mvn test` before reporting completion.
- Exercise create, first cancellation, repeated cancellation, and not-found through HTTP for user-visible verification.

