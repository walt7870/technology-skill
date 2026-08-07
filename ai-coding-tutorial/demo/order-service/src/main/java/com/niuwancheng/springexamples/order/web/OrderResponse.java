package com.niuwancheng.springexamples.order.web;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

import com.niuwancheng.springexamples.order.domain.Order;

public record OrderResponse(
        UUID id,
        String customerId,
        BigDecimal totalAmount,
        String currency,
        String status,
        Instant createdAt) {

    public static OrderResponse from(Order order) {
        return new OrderResponse(
                order.id(),
                order.customerId(),
                order.totalAmount(),
                order.currency(),
                order.status().name(),
                order.createdAt());
    }
}
