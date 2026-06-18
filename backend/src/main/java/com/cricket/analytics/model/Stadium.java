package com.cricket.analytics.model;

import jakarta.persistence.*;

@Entity
@Table(name = "stadiums")
public class Stadium {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String city;

    @ManyToOne
    @JoinColumn(name = "country_id")
    private Country country;

    private Integer avgFirstInningsScore;
    private Integer avgSecondInningsScore;
    private Integer highestScore;
    private Integer lowestScore;
    private Double winPctBatFirst;
    private Double winPctChasing;
    private String logoUrl; // image or photo of the stadium

    public Stadium() {}

    public Stadium(String name, String city, Country country, Integer avgFirstInningsScore, Integer avgSecondInningsScore, Integer highestScore, Integer lowestScore, Double winPctBatFirst, Double winPctChasing, String logoUrl) {
        this.name = name;
        this.city = city;
        this.country = country;
        this.avgFirstInningsScore = avgFirstInningsScore;
        this.avgSecondInningsScore = avgSecondInningsScore;
        this.highestScore = highestScore;
        this.lowestScore = lowestScore;
        this.winPctBatFirst = winPctBatFirst;
        this.winPctChasing = winPctChasing;
        this.logoUrl = logoUrl;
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

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public Country getCountry() {
        return country;
    }

    public void setCountry(Country country) {
        this.country = country;
    }

    public Integer getAvgFirstInningsScore() {
        return avgFirstInningsScore;
    }

    public void setAvgFirstInningsScore(Integer avgFirstInningsScore) {
        this.avgFirstInningsScore = avgFirstInningsScore;
    }

    public Integer getAvgSecondInningsScore() {
        return avgSecondInningsScore;
    }

    public void setAvgSecondInningsScore(Integer avgSecondInningsScore) {
        this.avgSecondInningsScore = avgSecondInningsScore;
    }

    public Integer getHighestScore() {
        return highestScore;
    }

    public void setHighestScore(Integer highestScore) {
        this.highestScore = highestScore;
    }

    public Integer getLowestScore() {
        return lowestScore;
    }

    public void setLowestScore(Integer lowestScore) {
        this.lowestScore = lowestScore;
    }

    public Double getWinPctBatFirst() {
        return winPctBatFirst;
    }

    public void setWinPctBatFirst(Double winPctBatFirst) {
        this.winPctBatFirst = winPctBatFirst;
    }

    public Double getWinPctChasing() {
        return winPctChasing;
    }

    public void setWinPctChasing(Double winPctChasing) {
        this.winPctChasing = winPctChasing;
    }

    public String getLogoUrl() {
        return logoUrl;
    }

    public void setLogoUrl(String logoUrl) {
        this.logoUrl = logoUrl;
    }
}
