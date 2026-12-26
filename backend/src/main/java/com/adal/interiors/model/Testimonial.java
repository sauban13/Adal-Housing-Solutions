package com.adal.interiors.model;

import jakarta.persistence.*;

@Entity
@Table(name = "testimonials")
public class Testimonial {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String clientName;

    private String neighborhood;

    private String homeType;

    private Integer rating;

    @Column(length = 800)
    private String quote;

    private String projectType;

    public Testimonial() {}

    public Testimonial(String clientName, String neighborhood, String homeType,
                       Integer rating, String quote, String projectType) {
        this.clientName = clientName;
        this.neighborhood = neighborhood;
        this.homeType = homeType;
        this.rating = rating;
        this.quote = quote;
        this.projectType = projectType;
    }

    public Long getId() { return id; }
    public String getClientName() { return clientName; }
    public String getNeighborhood() { return neighborhood; }
    public String getHomeType() { return homeType; }
    public Integer getRating() { return rating; }
    public String getQuote() { return quote; }
    public String getProjectType() { return projectType; }
}
