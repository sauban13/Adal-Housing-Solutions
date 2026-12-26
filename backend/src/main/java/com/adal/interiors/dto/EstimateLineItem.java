package com.adal.interiors.dto;

public record EstimateLineItem(
        String key,
        String label,
        String note,
        int minInr,
        int maxInr
) {}
