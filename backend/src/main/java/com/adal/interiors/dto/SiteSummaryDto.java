package com.adal.interiors.dto;

public record SiteSummaryDto(
        long portfolioProjects,
        long roomCategories,
        long happyReviews,
        String warrantyLabel,
        String deliveryTimeline,
        String consultationFee
) {}
