package com.adal.interiors.dto;

import java.util.List;

public record EstimateResponse(
        String homeType,
        String finishTier,
        String finishLabel,
        int minTotalInr,
        int maxTotalInr,
        String formattedRange,
        int estimatedWeeks,
        List<EstimateLineItem> lineItems,
        String disclaimer
) {}
