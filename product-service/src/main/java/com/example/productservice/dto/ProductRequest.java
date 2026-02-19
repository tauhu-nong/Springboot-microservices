package com.example.productservice.dto;

import org.springframework.web.bind.annotation.RequestBody;

import java.math.BigDecimal;

public record ProductRequest(String id, String name, String description, BigDecimal price, String imageUrl) {
}
