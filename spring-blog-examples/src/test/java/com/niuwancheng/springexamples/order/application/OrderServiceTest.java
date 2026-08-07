package com.niuwancheng.springexamples.order.application;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.math.BigDecimal;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.concurrent.atomic.AtomicReference;

import com.niuwancheng.springexamples.order.config.OrderProperties;
import com.niuwancheng.springexamples.order.domain.Order;
import com.niuwancheng.springexamples.order.port.OrderRepository;
import org.junit.jupiter.api.Test;

class OrderServiceTest {

    private final AtomicReference<Order> savedOrder = new AtomicReference<>();
    private final OrderRepository repository = order -> {
        savedOrder.set(order);
        return order;
    };
    private final Clock clock = Clock.fixed(Instant.parse("2026-07-16T10:00:00Z"), ZoneOffset.UTC);
    private final OrderProperties properties = new OrderProperties("CNY", new BigDecimal("10000.00"));
    private final OrderService service = new OrderService(repository, properties, clock);

    @Test
    void createsOrderWithoutStartingSpring() {
        Order result = service.create(new CreateOrderCommand("C-1001", new BigDecimal("199.00")));

        assertThat(result).isSameAs(savedOrder.get());
        assertThat(result.customerId()).isEqualTo("C-1001");
        assertThat(result.currency()).isEqualTo("CNY");
        assertThat(result.createdAt()).isEqualTo(Instant.parse("2026-07-16T10:00:00Z"));
    }

    @Test
    void rejectsAmountAboveConfiguredBoundary() {
        assertThatThrownBy(() -> service.create(
                new CreateOrderCommand("C-1001", new BigDecimal("10000.01"))))
                .isInstanceOf(OrderAmountExceededException.class)
                .hasMessageContaining("10000.00");
        assertThat(savedOrder).hasValue(null);
    }
}
