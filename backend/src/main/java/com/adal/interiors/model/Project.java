package com.adal.interiors.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "projects")
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, unique = true)
    private String slug;

    @Column(nullable = false)
    private String category; // kitchen, living, bedroom, wardrobe, dining, kids, study

    @Column(nullable = false)
    private String style; // Modern Luxury, Contemporary, Space-Saving, Minimalist

    @Column(nullable = false)
    private String location;

    private Integer areaSqft;

    private Integer durationWeeks;

    @Column(nullable = false)
    private String priceRangeLabel;

    private Integer startingPriceInr;

    @Column(nullable = false)
    private String imageUrl;

    @Column(length = 1200)
    private String summary;

    @Column(length = 800)
    private String materials; // comma-separated

    @Column(length = 800)
    private String highlights; // pipe-separated

    private boolean featured;

    private LocalDateTime createdAt = LocalDateTime.now();

    public Project() {}

    public Project(String title, String slug, String category, String style, String location,
                   Integer areaSqft, Integer durationWeeks, String priceRangeLabel, Integer startingPriceInr,
                   String imageUrl, String summary, String materials, String highlights, boolean featured) {
        this.title = title;
        this.slug = slug;
        this.category = category;
        this.style = style;
        this.location = location;
        this.areaSqft = areaSqft;
        this.durationWeeks = durationWeeks;
        this.priceRangeLabel = priceRangeLabel;
        this.startingPriceInr = startingPriceInr;
        this.imageUrl = imageUrl;
        this.summary = summary;
        this.materials = materials;
        this.highlights = highlights;
        this.featured = featured;
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getStyle() { return style; }
    public void setStyle(String style) { this.style = style; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public Integer getAreaSqft() { return areaSqft; }
    public void setAreaSqft(Integer areaSqft) { this.areaSqft = areaSqft; }
    public Integer getDurationWeeks() { return durationWeeks; }
    public void setDurationWeeks(Integer durationWeeks) { this.durationWeeks = durationWeeks; }
    public String getPriceRangeLabel() { return priceRangeLabel; }
    public void setPriceRangeLabel(String priceRangeLabel) { this.priceRangeLabel = priceRangeLabel; }
    public Integer getStartingPriceInr() { return startingPriceInr; }
    public void setStartingPriceInr(Integer startingPriceInr) { this.startingPriceInr = startingPriceInr; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
    public String getMaterials() { return materials; }
    public void setMaterials(String materials) { this.materials = materials; }
    public String getHighlights() { return highlights; }
    public void setHighlights(String highlights) { this.highlights = highlights; }
    public boolean isFeatured() { return featured; }
    public void setFeatured(boolean featured) { this.featured = featured; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
