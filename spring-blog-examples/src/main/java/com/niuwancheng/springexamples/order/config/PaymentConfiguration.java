package com.niuwancheng.springexamples.order.config;

import com.niuwancheng.springexamples.order.infrastructure.PaymentClient;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;

@Configuration(proxyBeanMethods = false)
@EnableConfigurationProperties(PaymentProperties.class)
public class PaymentConfiguration {

    @Bean
    PaymentClient paymentClient(
            PaymentProperties properties,
            RestClient.Builder builder) {
        return new PaymentClient(
                builder.baseUrl(properties.baseUrl().toString()).build(),
                properties.connectTimeout(),
                properties.readTimeout(),
                properties.maxAttempts());
    }
}
