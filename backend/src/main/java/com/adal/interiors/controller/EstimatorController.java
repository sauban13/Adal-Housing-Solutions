package com.adal.interiors.controller;

import com.adal.interiors.dto.EstimateRequest;
import com.adal.interiors.dto.EstimateResponse;
import com.adal.interiors.service.EstimatorService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/estimate")
public class EstimatorController {

    private final EstimatorService estimatorService;

    public EstimatorController(EstimatorService estimatorService) {
        this.estimatorService = estimatorService;
    }

    @PostMapping
    public EstimateResponse estimate(@Valid @RequestBody EstimateRequest request) {
        return estimatorService.calculate(request);
    }
}
