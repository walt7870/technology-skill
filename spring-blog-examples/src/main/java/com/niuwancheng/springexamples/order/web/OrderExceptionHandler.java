package com.niuwancheng.springexamples.order.web;

import java.util.Map;

import com.niuwancheng.springexamples.order.application.OrderAmountExceededException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class OrderExceptionHandler {

    @ExceptionHandler(OrderAmountExceededException.class)
    ResponseEntity<Map<String, String>> handleAmountExceeded(OrderAmountExceededException exception) {
        return ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY)
                .body(Map.of("code", "ORDER_AMOUNT_EXCEEDED", "message", exception.getMessage()));
    }
}
