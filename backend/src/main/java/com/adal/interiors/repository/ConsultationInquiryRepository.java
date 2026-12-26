package com.adal.interiors.repository;

import com.adal.interiors.model.ConsultationInquiry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ConsultationInquiryRepository extends JpaRepository<ConsultationInquiry, Long> {
    List<ConsultationInquiry> findAllByOrderByCreatedAtDesc();
}
