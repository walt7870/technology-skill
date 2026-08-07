package com.niuwancheng.springexamples.order.application;

import java.math.BigDecimal;

public class OrderAmountExceededException extends RuntimeException {

    public OrderAmountExceededException(BigDecimal maxAmount) {
        super("订单金额不能超过 " + maxAmount);
    }
}
