package com.niuwancheng.springexamples.order.config;

import java.math.BigDecimal;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

@Validated
@ConfigurationProperties("orders")
public record OrderProperties(
        @NotBlank String currency,
        @DecimalMin("0.01") BigDecimal maxAmount) {
}
