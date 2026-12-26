package com.adal.interiors.dto;

import java.util.List;

public record ShowroomInfoDto(
        String brandName,
        String tagline,
        String phone,
        String whatsappNumber,
        String whatsappUrl,
        String address,
        String city,
        String mapLink,
        double latitude,
        double longitude,
        List<WorkingHourRow> workingHours,
        List<String> showroomHighlights
) {
    public record WorkingHourRow(String day, String hours, boolean closed) {}
}
