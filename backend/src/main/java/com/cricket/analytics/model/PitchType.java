package com.cricket.analytics.model;

import jakarta.persistence.*;

@Entity
@Table(name = "pitch_types")
public class PitchType {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name; // e.g. Batting Friendly, Bowling Friendly, Pace Friendly, Spin Friendly, Balanced

    @Column(length = 500)
    private String description;

    public PitchType() {}

    public PitchType(String name, String description) {
        this.name = name;
        this.description = description;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
