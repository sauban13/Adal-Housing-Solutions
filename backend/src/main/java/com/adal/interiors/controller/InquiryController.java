package com.adal.interiors.controller;

import com.adal.interiors.dto.InquiryRequest;
import com.adal.interiors.dto.InquiryStatusUpdateRequest;
import com.adal.interiors.model.ConsultationInquiry;
import com.adal.interiors.service.InquiryService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inquiries")
public class InquiryController {

    private final InquiryService inquiryService;

    public InquiryController(InquiryService inquiryService) {
        this.inquiryService = inquiryService;
    }

    @PostMapping
    public ResponseEntity<ConsultationInquiry> submit(@Valid @RequestBody InquiryRequest request) {
        ConsultationInquiry saved = inquiryService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @GetMapping
    public List<ConsultationInquiry> listAll() {
        return inquiryService.listAll();
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ConsultationInquiry> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody InquiryStatusUpdateRequest request) {
        return inquiryService.updateStatus(id, request.status())
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        return inquiryService.delete(id)
                ? ResponseEntity.noContent().build()
                : ResponseEntity.notFound().build();
    }
}
