package com.niuwancheng.springexamples.order.domain;

public class OrderCannotBeCancelledException extends RuntimeException {

    public OrderCannotBeCancelledException(OrderStatus status) {
        super("Order cannot be cancelled from status " + status);
    }
}
