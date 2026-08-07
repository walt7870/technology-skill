package com.niuwancheng.springexamples.order.web;

import java.util.Map;

import com.niuwancheng.springexamples.order.application.OrderAmountExceededException;
import com.niuwancheng.springexamples.order.application.OrderNotFoundException;
import com.niuwancheng.springexamples.order.domain.OrderCannotBeCancelledException;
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

    @ExceptionHandler(OrderNotFoundException.class)
    ResponseEntity<Map<String, String>> handleNotFound(OrderNotFoundException exception) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("code", "ORDER_NOT_FOUND", "message", exception.getMessage()));
    }

    @ExceptionHandler(OrderCannotBeCancelledException.class)
    ResponseEntity<Map<String, String>> handleCannotCancel(OrderCannotBeCancelledException exception) {
        return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(Map.of("code", "ORDER_CANNOT_BE_CANCELLED", "message", exception.getMessage()));
    }
}
