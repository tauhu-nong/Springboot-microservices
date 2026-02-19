package com.example.orderservice.dto;

import java.math.BigDecimal;

public record OrderRequest(Long userId, String product, BigDecimal price, Integer quantity) {
}
