package com.adal.interiors.service;

import com.adal.interiors.dto.EstimateRequest;
import com.adal.interiors.dto.EstimateResponse;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class EstimatorServiceTest {

    private final EstimatorService service = new EstimatorService();

    @Test
    void buildsPvcUpvcScopePlanWithSiteMeasurementPricingPolicy() {
        EstimateResponse basic = service.calculate(
                new EstimateRequest("2 BHK", List.of("kitchen", "wardrobes"), "essential")
        );
        EstimateResponse designer = service.calculate(
                new EstimateRequest("3 BHK", List.of("kitchen", "wardrobes", "tv-unit"), "signature")
        );

        assertEquals(2, basic.lineItems().size());
        assertEquals("Price varies with site measurements", basic.formattedRange());
        assertEquals(0, basic.minTotalInr());
        assertEquals(0, basic.maxTotalInr());
        assertTrue(designer.estimatedWeeks() >= basic.estimatedWeeks());
        assertTrue(designer.disclaimer().toLowerCase().contains("pvc"));
    }
}
