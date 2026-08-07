package com.niuwancheng.springexamples.order.application;

import java.time.Clock;
import java.time.Instant;
import java.util.UUID;

import com.niuwancheng.springexamples.order.config.OrderProperties;
import com.niuwancheng.springexamples.order.domain.Order;
import com.niuwancheng.springexamples.order.domain.OrderStatus;
import com.niuwancheng.springexamples.order.port.OrderRepository;
import org.springframework.stereotype.Service;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderProperties properties;
    private final Clock clock;

    public OrderService(OrderRepository orderRepository, OrderProperties properties, Clock clock) {
        this.orderRepository = orderRepository;
        this.properties = properties;
        this.clock = clock;
    }

    public Order create(CreateOrderCommand command) {
        if (command.totalAmount().compareTo(properties.maxAmount()) > 0) {
            throw new OrderAmountExceededException(properties.maxAmount());
        }

        Order order = new Order(
                UUID.randomUUID(),
                command.customerId(),
                command.totalAmount(),
                properties.currency(),
                OrderStatus.CREATED,
                Instant.now(clock));
        return orderRepository.save(order);
    }

    public Order cancel(UUID id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new OrderNotFoundException(id));
        Order cancelled = order.cancel();
        if (cancelled == order) {
            return order;
        }
        return orderRepository.save(cancelled);
    }
}
