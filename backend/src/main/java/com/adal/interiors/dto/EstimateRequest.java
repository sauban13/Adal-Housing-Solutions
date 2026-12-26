package com.adal.interiors.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;

public record EstimateRequest(
        @NotBlank(message = "Home type is required")
        String homeType,

        @NotEmpty(message = "Select at least one room or scope")
        List<String> rooms,

        @NotBlank(message = "Finish tier is required")
        String finishTier
) {}
