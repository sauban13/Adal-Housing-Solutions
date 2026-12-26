package com.adal.interiors.service;

import com.adal.interiors.dto.ShowroomInfoDto;
import com.adal.interiors.dto.ShowroomInfoDto.WorkingHourRow;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ShowroomService {

    @Value("${adal.brand.name}")
    private String brandName;

    @Value("${adal.brand.tagline}")
    private String tagline;

    @Value("${adal.brand.phone}")
    private String phone;

    @Value("${adal.brand.whatsapp}")
    private String whatsapp;

    @Value("${adal.brand.address}")
    private String address;

    @Value("${adal.brand.map-link}")
    private String mapLink;

    @Value("${adal.brand.latitude}")
    private double latitude;

    @Value("${adal.brand.longitude}")
    private double longitude;

    public ShowroomInfoDto getShowroomInfo() {
        List<WorkingHourRow> hours = List.of(
                new WorkingHourRow("Monday", "10:30 AM – 8:00 PM", false),
                new WorkingHourRow("Tuesday", "10:30 AM – 8:00 PM", false),
                new WorkingHourRow("Wednesday", "10:30 AM – 8:00 PM", false),
                new WorkingHourRow("Thursday", "10:30 AM – 8:00 PM", false),
                new WorkingHourRow("Friday", "Closed", true),
                new WorkingHourRow("Saturday", "10:30 AM – 8:00 PM", false),
                new WorkingHourRow("Sunday", "10:30 AM – 8:00 PM", false)
        );

        List<String> highlights = List.of(
                "100% PVC & uPVC Waterproof Modular Kitchen & Wardrobe Displays",
                "Fluted PVC Wall Louvers, Ceiling Panels & UV Marble Sheets",
                "Soft-Close Hardware & Color Finish Swatch Gallery",
                "Free 1-on-1 Consultation & On-Site Measurement (Price varies with site measurements)"
        );

        String whatsappUrl = "https://wa.me/" + whatsapp
                + "?text=Hello%20ADAL%20Housing%20Solutions%2C%20I%20would%20like%20to%20book%20a%20free%20PVC%20%26%20uPVC%20interior%20consultation%20and%20site%20measurement.";

        return new ShowroomInfoDto(
                brandName,
                tagline,
                phone,
                whatsapp,
                whatsappUrl,
                address,
                "Jamshedpur, Jharkhand",
                mapLink,
                latitude,
                longitude,
                hours,
                highlights
        );
    }
}
