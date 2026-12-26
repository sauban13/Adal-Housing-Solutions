package com.adal.interiors.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "consultation_inquiries")
public class ConsultationInquiry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String customerName;

    @Column(nullable = false)
    private String phone;

    private String email;

    private String homeType; // 1 BHK, 2 BHK, 3 BHK, 4 BHK / Villa, Single Room

    private String propertyLocation;

    private String roomFocus;

    private String estimatedBudget;

    @Column(length = 1200)
    private String message;

    private String sourcePage; // hero, modal, estimator, contact

    @Column(nullable = false)
    private String status = "NEW"; // NEW, CONTACTED, SITE_VISIT_SCHEDULED, CLOSED

    private LocalDateTime createdAt = LocalDateTime.now();

    public ConsultationInquiry() {}

    public Long getId() { return id; }
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getHomeType() { return homeType; }
    public void setHomeType(String homeType) { this.homeType = homeType; }
    public String getPropertyLocation() { return propertyLocation; }
    public void setPropertyLocation(String propertyLocation) { this.propertyLocation = propertyLocation; }
    public String getRoomFocus() { return roomFocus; }
    public void setRoomFocus(String roomFocus) { this.roomFocus = roomFocus; }
    public String getEstimatedBudget() { return estimatedBudget; }
    public void setEstimatedBudget(String estimatedBudget) { this.estimatedBudget = estimatedBudget; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public String getSourcePage() { return sourcePage; }
    public void setSourcePage(String sourcePage) { this.sourcePage = sourcePage; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
