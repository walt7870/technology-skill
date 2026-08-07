package com.niuwancheng.springexamples.order.port;

import com.niuwancheng.springexamples.order.domain.Order;

public interface OrderRepository {
    Order save(Order order);
}
