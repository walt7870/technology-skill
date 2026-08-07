package com.niuwancheng.springexamples.order.application;

import java.math.BigDecimal;

public record CreateOrderCommand(String customerId, BigDecimal totalAmount) {
}
