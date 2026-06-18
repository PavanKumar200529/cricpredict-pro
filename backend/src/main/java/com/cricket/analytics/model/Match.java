package com.cricket.analytics.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "matches")
public class Match {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "team1_id", nullable = false)
    private Team team1;

    @ManyToOne
    @JoinColumn(name = "team2_id", nullable = false)
    private Team team2;

    @ManyToOne
    @JoinColumn(name = "stadium_id", nullable = false)
    private Stadium stadium;

    @ManyToOne
    @JoinColumn(name = "pitch_type_id")
    private PitchType pitchType;

    private String matchType; // e.g. T20, ODI
    private Integer totalOvers; // e.g. 20, 50
    private String status; // SCHEDULED, LIVE, COMPLETED, INTERRUPTED
    private LocalDateTime matchDate;

    // Current State for Live Matches
    private Integer currentInnings; // 1 or 2
    private Integer currentRuns;
    private Integer currentWickets;
    private Double currentOvers;
    private String powerplayStatus; // e.g. "P1", "P2", "OFF"

    public Match() {}

    public Match(Team team1, Team team2, Stadium stadium, PitchType pitchType, String matchType, Integer totalOvers, String status, LocalDateTime matchDate) {
        this.team1 = team1;
        this.team2 = team2;
        this.stadium = stadium;
        this.pitchType = pitchType;
        this.matchType = matchType;
        this.totalOvers = totalOvers;
        this.status = status;
        this.matchDate = matchDate;
        this.currentInnings = 1;
        this.currentRuns = 0;
        this.currentWickets = 0;
        this.currentOvers = 0.0;
        this.powerplayStatus = "P1";
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Team getTeam1() {
        return team1;
    }

    public void setTeam1(Team team1) {
        this.team1 = team1;
    }

    public Team getTeam2() {
        return team2;
    }

    public void setTeam2(Team team2) {
        this.team2 = team2;
    }

    public Stadium getStadium() {
        return stadium;
    }

    public void setStadium(Stadium stadium) {
        this.stadium = stadium;
    }

    public PitchType getPitchType() {
        return pitchType;
    }

    public void setPitchType(PitchType pitchType) {
        this.pitchType = pitchType;
    }

    public String getMatchType() {
        return matchType;
    }

    public void setMatchType(String matchType) {
        this.matchType = matchType;
    }

    public Integer getTotalOvers() {
        return totalOvers;
    }

    public void setTotalOvers(Integer totalOvers) {
        this.totalOvers = totalOvers;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getMatchDate() {
        return matchDate;
    }

    public void setMatchDate(LocalDateTime matchDate) {
        this.matchDate = matchDate;
    }

    public Integer getCurrentInnings() {
        return currentInnings;
    }

    public void setCurrentInnings(Integer currentInnings) {
        this.currentInnings = currentInnings;
    }

    public Integer getCurrentRuns() {
        return currentRuns;
    }

    public void setCurrentRuns(Integer currentRuns) {
        this.currentRuns = currentRuns;
    }

    public Integer getCurrentWickets() {
        return currentWickets;
    }

    public void setCurrentWickets(Integer currentWickets) {
        this.currentWickets = currentWickets;
    }

    public Double getCurrentOvers() {
        return currentOvers;
    }

    public void setCurrentOvers(Double currentOvers) {
        this.currentOvers = currentOvers;
    }

    public String getPowerplayStatus() {
        return powerplayStatus;
    }

    public void setPowerplayStatus(String powerplayStatus) {
        this.powerplayStatus = powerplayStatus;
    }
}
