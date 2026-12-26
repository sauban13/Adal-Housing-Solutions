package com.adal.interiors.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record InquiryRequest(
        @NotBlank(message = "Please enter your name")
        @Size(max = 120, message = "Name is too long")
        String customerName,

        @NotBlank(message = "Please enter your phone number")
        @Pattern(regexp = "^[0-9+\\-\\s]{10,18}$", message = "Please enter a valid 10-digit phone number")
        String phone,

        @Size(max = 150)
        String email,

        String homeType,
        String propertyLocation,
        String roomFocus,
        String estimatedBudget,

        @Size(max = 1000)
        String message,

        String sourcePage
) {}
