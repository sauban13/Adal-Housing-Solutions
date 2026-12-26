package com.adal.interiors.service;

import com.adal.interiors.dto.InquiryRequest;
import com.adal.interiors.model.ConsultationInquiry;
import com.adal.interiors.repository.ConsultationInquiryRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Set;

@Service
public class InquiryService {

    private static final Set<String> ALLOWED_STATUSES = Set.of(
            "NEW", "CONTACTED", "SITE_VISIT_SCHEDULED", "CLOSED"
    );

    private final ConsultationInquiryRepository repository;

    public InquiryService(ConsultationInquiryRepository repository) {
        this.repository = repository;
    }

    public ConsultationInquiry create(InquiryRequest req) {
        ConsultationInquiry inquiry = new ConsultationInquiry();
        inquiry.setCustomerName(req.customerName().trim());
        inquiry.setPhone(req.phone().trim());
        inquiry.setEmail(trimOrNull(req.email()));
        inquiry.setHomeType(defaultIfBlank(req.homeType(), "2 BHK"));
        inquiry.setPropertyLocation(defaultIfBlank(req.propertyLocation(), "Jamshedpur"));
        inquiry.setRoomFocus(trimOrNull(req.roomFocus()));
        inquiry.setEstimatedBudget(trimOrNull(req.estimatedBudget()));
        inquiry.setMessage(trimOrNull(req.message()));
        inquiry.setSourcePage(defaultIfBlank(req.sourcePage(), "website"));
        inquiry.setStatus("NEW");
        inquiry.setCreatedAt(LocalDateTime.now());
        return repository.save(inquiry);
    }

    public List<ConsultationInquiry> listAll() {
        return repository.findAllByOrderByCreatedAtDesc();
    }

    public Optional<ConsultationInquiry> updateStatus(Long id, String status) {
        String normalized = status.trim().toUpperCase();
        if (!ALLOWED_STATUSES.contains(normalized)) {
            throw new IllegalArgumentException("Invalid status: " + status);
        }
        return repository.findById(id).map(existing -> {
            existing.setStatus(normalized);
            return repository.save(existing);
        });
    }

    public boolean delete(Long id) {
        if (!repository.existsById(id)) {
            return false;
        }
        repository.deleteById(id);
        return true;
    }

    private String trimOrNull(String val) {
        if (val == null || val.isBlank()) return null;
        return val.trim();
    }

    private String defaultIfBlank(String val, String fallback) {
        if (val == null || val.isBlank()) return fallback;
        return val.trim();
    }
}
