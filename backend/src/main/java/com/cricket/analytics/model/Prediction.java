package com.cricket.analytics.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "predictions")
public class Prediction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "match_id")
    private Match match;

    private String matchName;
    private String venueName;
    private LocalDateTime timestamp;
    private String currentScore;
    private Double currentOvers;
    private Integer predictedScoreMin;
    private Integer predictedScoreMax;
    private Integer actualScore;
    private Double accuracyPct;
    private Double confidencePct;
    private Double expectedRunRate;
    private Double wicketProjection;
    private String status; // SETTLED, LIVE, RAIN DELAY

    public Prediction() {}

    public Prediction(Match match, String matchName, String venueName, LocalDateTime timestamp, String currentScore, Double currentOvers, Integer predictedScoreMin, Integer predictedScoreMax, Integer actualScore, Double accuracyPct, Double confidencePct, Double expectedRunRate, Double wicketProjection, String status) {
        this.match = match;
        this.matchName = matchName;
        this.venueName = venueName;
        this.timestamp = timestamp;
        this.currentScore = currentScore;
        this.currentOvers = currentOvers;
        this.predictedScoreMin = predictedScoreMin;
        this.predictedScoreMax = predictedScoreMax;
        this.actualScore = actualScore;
        this.accuracyPct = accuracyPct;
        this.confidencePct = confidencePct;
        this.expectedRunRate = expectedRunRate;
        this.wicketProjection = wicketProjection;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Match getMatch() {
        return match;
    }

    public void setMatch(Match match) {
        this.match = match;
    }

    public String getMatchName() {
        return matchName;
    }

    public void setMatchName(String matchName) {
        this.matchName = matchName;
    }

    public String getVenueName() {
        return venueName;
    }

    public void setVenueName(String venueName) {
        this.venueName = venueName;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }

    public String getCurrentScore() {
        return currentScore;
    }

    public void setCurrentScore(String currentScore) {
        this.currentScore = currentScore;
    }

    public Double getCurrentOvers() {
        return currentOvers;
    }

    public void setCurrentOvers(Double currentOvers) {
        this.currentOvers = currentOvers;
    }

    public Integer getPredictedScoreMin() {
        return predictedScoreMin;
    }

    public void setPredictedScoreMin(Integer predictedScoreMin) {
        this.predictedScoreMin = predictedScoreMin;
    }

    public Integer getPredictedScoreMax() {
        return predictedScoreMax;
    }

    public void setPredictedScoreMax(Integer predictedScoreMax) {
        this.predictedScoreMax = predictedScoreMax;
    }

    public Integer getActualScore() {
        return actualScore;
    }

    public void setActualScore(Integer actualScore) {
        this.actualScore = actualScore;
    }

    public Double getAccuracyPct() {
        return accuracyPct;
    }

    public void setAccuracyPct(Double accuracyPct) {
        this.accuracyPct = accuracyPct;
    }

    public Double getConfidencePct() {
        return confidencePct;
    }

    public void setConfidencePct(Double confidencePct) {
        this.confidencePct = confidencePct;
    }

    public Double getExpectedRunRate() {
        return expectedRunRate;
    }

    public void setExpectedRunRate(Double expectedRunRate) {
        this.expectedRunRate = expectedRunRate;
    }

    public Double getWicketProjection() {
        return wicketProjection;
    }

    public void setWicketProjection(Double wicketProjection) {
        this.wicketProjection = wicketProjection;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
