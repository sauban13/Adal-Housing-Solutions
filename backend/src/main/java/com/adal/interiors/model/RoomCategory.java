package com.adal.interiors.model;

import jakarta.persistence.*;

@Entity
@Table(name = "room_categories")
public class RoomCategory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "category_key", nullable = false, unique = true)
    private String key;

    @Column(nullable = false)
    private String name;

    private String tagline;

    @Column(length = 600)
    private String description;

    private String imageUrl;

    private Integer startingPriceInr;

    private String priceUnit;

    private Integer designCount;

    private Integer displayOrder;

    public RoomCategory() {}

    public RoomCategory(String key, String name, String tagline, String description,
                        String imageUrl, Integer startingPriceInr, String priceUnit,
                        Integer designCount, Integer displayOrder) {
        this.key = key;
        this.name = name;
        this.tagline = tagline;
        this.description = description;
        this.imageUrl = imageUrl;
        this.startingPriceInr = startingPriceInr;
        this.priceUnit = priceUnit;
        this.designCount = designCount;
        this.displayOrder = displayOrder;
    }

    public Long getId() { return id; }
    public String getKey() { return key; }
    public String getName() { return name; }
    public String getTagline() { return tagline; }
    public String getDescription() { return description; }
    public String getImageUrl() { return imageUrl; }
    public Integer getStartingPriceInr() { return startingPriceInr; }
    public String getPriceUnit() { return priceUnit; }
    public Integer getDesignCount() { return designCount; }
    public Integer getDisplayOrder() { return displayOrder; }
}
