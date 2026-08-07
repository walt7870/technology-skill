package com.niuwancheng.springexamples.order.domain;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

import org.junit.jupiter.api.Test;

class OrderTest {

    @Test
    void movesCreatedOrderToCancelled() {
        Order created = order(OrderStatus.CREATED);

        Order cancelled = created.cancel();

        assertThat(cancelled.id()).isEqualTo(created.id());
        assertThat(cancelled.status()).isEqualTo(OrderStatus.CANCELLED);
        assertThat(created.status()).isEqualTo(OrderStatus.CREATED);
    }

    @Test
    void returnsSameOrderWhenCancellationIsRepeated() {
        Order cancelled = order(OrderStatus.CANCELLED);

        assertThat(cancelled.cancel()).isSameAs(cancelled);
    }

    @Test
    void rejectsPaidOrder() {
        Order paid = order(OrderStatus.PAID);

        assertThatThrownBy(paid::cancel)
                .isInstanceOf(OrderCannotBeCancelledException.class)
                .hasMessageContaining("PAID");
    }

    private Order order(OrderStatus status) {
        return new Order(
                UUID.fromString("b1521624-1389-4e44-84ee-f78f1a8e4228"),
                "C-1001",
                new BigDecimal("199.00"),
                "CNY",
                status,
                Instant.parse("2026-07-16T10:00:00Z"));
    }
}
