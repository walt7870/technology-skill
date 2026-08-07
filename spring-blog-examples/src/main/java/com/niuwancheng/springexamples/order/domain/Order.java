package com.niuwancheng.springexamples.order.domain;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

public record Order(
        UUID id,
        String customerId,
        BigDecimal totalAmount,
        String currency,
        OrderStatus status,
        Instant createdAt) {
}
