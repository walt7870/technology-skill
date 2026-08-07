package com.niuwancheng.springexamples.order.application;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.math.BigDecimal;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicReference;

import com.niuwancheng.springexamples.order.config.OrderProperties;
import com.niuwancheng.springexamples.order.domain.Order;
import com.niuwancheng.springexamples.order.domain.OrderCannotBeCancelledException;
import com.niuwancheng.springexamples.order.domain.OrderStatus;
import com.niuwancheng.springexamples.order.port.OrderRepository;
import org.junit.jupiter.api.Test;

class OrderServiceTest {

    private final AtomicReference<Order> savedOrder = new AtomicReference<>();
    private final TestOrderRepository repository = new TestOrderRepository(savedOrder);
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

    @Test
    void cancelsCreatedOrderAndPersistsNewState() {
        UUID id = UUID.randomUUID();
        repository.seed(order(id, OrderStatus.CREATED));

        Order result = service.cancel(id);

        assertThat(result.status()).isEqualTo(OrderStatus.CANCELLED);
        assertThat(savedOrder).hasValue(result);
        assertThat(repository.saveCalls()).isEqualTo(1);
    }

    @Test
    void treatsRepeatedCancellationAsIdempotent() {
        UUID id = UUID.randomUUID();
        Order cancelled = order(id, OrderStatus.CANCELLED);
        repository.seed(cancelled);

        Order result = service.cancel(id);

        assertThat(result).isSameAs(cancelled);
        assertThat(repository.saveCalls()).isZero();
    }

    @Test
    void rejectsCancellationAfterPayment() {
        UUID id = UUID.randomUUID();
        repository.seed(order(id, OrderStatus.PAID));

        assertThatThrownBy(() -> service.cancel(id))
                .isInstanceOf(OrderCannotBeCancelledException.class)
                .hasMessageContaining("PAID");
        assertThat(repository.saveCalls()).isZero();
    }

    @Test
    void reportsMissingOrder() {
        UUID id = UUID.randomUUID();

        assertThatThrownBy(() -> service.cancel(id))
                .isInstanceOf(OrderNotFoundException.class)
                .hasMessageContaining(id.toString());
    }

    private Order order(UUID id, OrderStatus status) {
        return new Order(
                id,
                "C-1001",
                new BigDecimal("199.00"),
                "CNY",
                status,
                Instant.parse("2026-07-16T10:00:00Z"));
    }

    private static final class TestOrderRepository implements OrderRepository {
        private final Map<UUID, Order> orders = new HashMap<>();
        private final AtomicReference<Order> savedOrder;
        private final AtomicInteger saveCalls = new AtomicInteger();

        private TestOrderRepository(AtomicReference<Order> savedOrder) {
            this.savedOrder = savedOrder;
        }

        void seed(Order order) {
            orders.put(order.id(), order);
        }

        @Override
        public Optional<Order> findById(UUID id) {
            return Optional.ofNullable(orders.get(id));
        }

        int saveCalls() {
            return saveCalls.get();
        }

        @Override
        public Order save(Order order) {
            orders.put(order.id(), order);
            savedOrder.set(order);
            saveCalls.incrementAndGet();
            return order;
        }
    }
}
