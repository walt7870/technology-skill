package com.niuwancheng.springexamples.order.infrastructure;

import java.time.Duration;

import org.springframework.web.client.RestClient;

public record PaymentClient(
        RestClient restClient,
        Duration connectTimeout,
        Duration readTimeout,
        int maxAttempts) {
}
