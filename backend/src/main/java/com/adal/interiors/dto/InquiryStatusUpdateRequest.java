package com.adal.interiors.dto;

import jakarta.validation.constraints.NotBlank;

public record InquiryStatusUpdateRequest(
        @NotBlank(message = "Status is required")
        String status
) {}
