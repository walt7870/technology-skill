package com.niuwancheng.springexamples.order.config;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.Duration;

import com.niuwancheng.springexamples.order.infrastructure.PaymentClient;
import org.junit.jupiter.api.Test;
import org.springframework.boot.autoconfigure.AutoConfigurations;
import org.springframework.boot.autoconfigure.context.ConfigurationPropertiesAutoConfiguration;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;
import org.springframework.web.client.RestClient;

class PaymentConfigurationTest {

    private final ApplicationContextRunner runner = new ApplicationContextRunner()
            .withConfiguration(AutoConfigurations.of(
                    ConfigurationPropertiesAutoConfiguration.class))
            .withUserConfiguration(PaymentConfiguration.class)
            .withBean(RestClient.Builder.class, RestClient::builder);

    @Test
    void bindsValidatedConfiguration() {
        runner.withPropertyValues(
                        "payment.base-url=https://pay.example.com",
                        "payment.connect-timeout=1s",
                        "payment.read-timeout=3s",
                        "payment.max-attempts=2")
                .run(context -> {
                    assertThat(context).hasNotFailed();
                    assertThat(context).hasSingleBean(PaymentProperties.class);
                    assertThat(context).hasSingleBean(PaymentClient.class);
                    assertThat(context.getBean(PaymentProperties.class).readTimeout())
                            .isEqualTo(Duration.ofSeconds(3));
                    assertThat(context.getBean(PaymentClient.class).maxAttempts())
                            .isEqualTo(2);
                });
    }

    @Test
    void rejectsInvalidRetryLimit() {
        runner.withPropertyValues(
                        "payment.base-url=https://pay.example.com",
                        "payment.connect-timeout=1s",
                        "payment.read-timeout=3s",
                        "payment.max-attempts=8")
                .run(context -> {
                    assertThat(context).hasFailed();
                    assertThat(context.getStartupFailure())
                            .hasStackTraceContaining("payment.max-attempts");
                });
    }

    @Test
    void rejectsMalformedDuration() {
        runner.withPropertyValues(
                        "payment.base-url=https://pay.example.com",
                        "payment.connect-timeout=1s",
                        "payment.read-timeout=fast",
                        "payment.max-attempts=2")
                .run(context -> {
                    assertThat(context).hasFailed();
                    assertThat(context.getStartupFailure())
                            .hasStackTraceContaining("payment.read-timeout");
                });
    }
}
