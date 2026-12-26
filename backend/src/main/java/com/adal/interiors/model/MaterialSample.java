package com.adal.interiors.model;

import jakarta.persistence.*;

@Entity
@Table(name = "material_samples")
public class MaterialSample {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String category;

    private String finishType;

    private String durabilityNote;

    private String swatchHex;

    private String accentHex;

    @Column(length = 500)
    private String description;

    public MaterialSample() {}

    public MaterialSample(String name, String category, String finishType, String durabilityNote,
                          String swatchHex, String accentHex, String description) {
        this.name = name;
        this.category = category;
        this.finishType = finishType;
        this.durabilityNote = durabilityNote;
        this.swatchHex = swatchHex;
        this.accentHex = accentHex;
        this.description = description;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getCategory() { return category; }
    public String getFinishType() { return finishType; }
    public String getDurabilityNote() { return durabilityNote; }
    public String getSwatchHex() { return swatchHex; }
    public String getAccentHex() { return accentHex; }
    public String getDescription() { return description; }
}
