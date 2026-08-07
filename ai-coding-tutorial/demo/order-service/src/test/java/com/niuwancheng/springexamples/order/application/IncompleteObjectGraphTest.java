package com.niuwancheng.springexamples.order.application;

import static org.assertj.core.api.Assertions.assertThat;

import java.math.BigDecimal;
import java.time.Clock;

import com.niuwancheng.springexamples.order.config.OrderProperties;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;

class IncompleteObjectGraphTest {

    private final ApplicationContextRunner contextRunner = new ApplicationContextRunner()
            .withBean(OrderProperties.class, () -> new OrderProperties("CNY", new BigDecimal("10000.00")))
            .withBean(Clock.class, Clock::systemUTC)
            .withBean(OrderService.class);

    @Test
    void contextFailsWhenOrderRepositoryIsMissing() {
        contextRunner.run(context -> {
            assertThat(context).hasFailed();
            assertThat(context.getStartupFailure())
                    .hasMessageContaining("OrderRepository");
        });
    }
}
