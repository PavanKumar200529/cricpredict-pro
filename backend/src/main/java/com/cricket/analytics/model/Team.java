package com.cricket.analytics.model;

import jakarta.persistence.*;

@Entity
@Table(name = "teams")
public class Team {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    private String shortName;
    private String logoUrl;
    private Integer iccRank;
    private Double winPct;
    private Integer averageScore;
    private Double averageChaseSuccess;
    private Integer battingStrength; // e.g. 92 (out of 100)
    private Integer bowlingStrength; // e.g. 88 (out of 100)
    private Integer matchesPlayed;
    private Integer wins;
    private Integer losses;
    private String form; // comma separated: e.g. W,W,L,W,W,W,W,L,W,W

    public Team() {}

    public Team(String name, String shortName, String logoUrl, Integer iccRank, Double winPct, Integer averageScore, Double averageChaseSuccess, Integer battingStrength, Integer bowlingStrength, Integer matchesPlayed, Integer wins, Integer losses, String form) {
        this.name = name;
        this.shortName = shortName;
        this.logoUrl = logoUrl;
        this.iccRank = iccRank;
        this.winPct = winPct;
        this.averageScore = averageScore;
        this.averageChaseSuccess = averageChaseSuccess;
        this.battingStrength = battingStrength;
        this.bowlingStrength = bowlingStrength;
        this.matchesPlayed = matchesPlayed;
        this.wins = wins;
        this.losses = losses;
        this.form = form;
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

    public String getShortName() {
        return shortName;
    }

    public void setShortName(String shortName) {
        this.shortName = shortName;
    }

    public String getLogoUrl() {
        return logoUrl;
    }

    public void setLogoUrl(String logoUrl) {
        this.logoUrl = logoUrl;
    }

    public Integer getIccRank() {
        return iccRank;
    }

    public void setIccRank(Integer iccRank) {
        this.iccRank = iccRank;
    }

    public Double getWinPct() {
        return winPct;
    }

    public void setWinPct(Double winPct) {
        this.winPct = winPct;
    }

    public Integer getAverageScore() {
        return averageScore;
    }

    public void setAverageScore(Integer averageScore) {
        this.averageScore = averageScore;
    }

    public Double getAverageChaseSuccess() {
        return averageChaseSuccess;
    }

    public void setAverageChaseSuccess(Double averageChaseSuccess) {
        this.averageChaseSuccess = averageChaseSuccess;
    }

    public Integer getBattingStrength() {
        return battingStrength;
    }

    public void setBattingStrength(Integer battingStrength) {
        this.battingStrength = battingStrength;
    }

    public Integer getBowlingStrength() {
        return bowlingStrength;
    }

    public void setBowlingStrength(Integer bowlingStrength) {
        this.bowlingStrength = bowlingStrength;
    }

    public Integer getMatchesPlayed() {
        return matchesPlayed;
    }

    public void setMatchesPlayed(Integer matchesPlayed) {
        this.matchesPlayed = matchesPlayed;
    }

    public Integer getWins() {
        return wins;
    }

    public void setWins(Integer wins) {
        this.wins = wins;
    }

    public Integer getLosses() {
        return losses;
    }

    public void setLosses(Integer losses) {
        this.losses = losses;
    }

    public String getForm() {
        return form;
    }

    public void setForm(String form) {
        this.form = form;
    }
}
