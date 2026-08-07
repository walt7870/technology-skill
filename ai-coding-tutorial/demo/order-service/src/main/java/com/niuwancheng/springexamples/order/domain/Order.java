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

    public Order cancel() {
        if (status == OrderStatus.CANCELLED) {
            return this;
        }
        if (status != OrderStatus.CREATED) {
            throw new OrderCannotBeCancelledException(status);
        }
        return new Order(id, customerId, totalAmount, currency, OrderStatus.CANCELLED, createdAt);
    }
}
