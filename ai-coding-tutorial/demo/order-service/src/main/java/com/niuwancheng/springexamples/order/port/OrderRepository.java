package com.niuwancheng.springexamples.order.port;

import java.util.Optional;
import java.util.UUID;

import com.niuwancheng.springexamples.order.domain.Order;

public interface OrderRepository {
    Optional<Order> findById(UUID id);

    Order save(Order order);
}
