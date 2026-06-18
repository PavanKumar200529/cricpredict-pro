package com.cricket.analytics.dto;

public class PredictionRequest {
    private Long team1Id;
    private Long team2Id;
    private Long stadiumId;
    private Long pitchTypeId;
    
    private Integer currentRuns;
    private Integer currentWickets;
    private Double currentOvers;
    private Integer totalOvers;
    
    private String weatherCondition;
    private Double weatherImpactScore;
    
    public PredictionRequest() {}

    public Long getTeam1Id() {
        return team1Id;
    }

    public void setTeam1Id(Long team1Id) {
        this.team1Id = team1Id;
    }

    public Long getTeam2Id() {
        return team2Id;
    }

    public void setTeam2Id(Long team2Id) {
        this.team2Id = team2Id;
    }

    public Long getStadiumId() {
        return stadiumId;
    }

    public void setStadiumId(Long stadiumId) {
        this.stadiumId = stadiumId;
    }

    public Long getPitchTypeId() {
        return pitchTypeId;
    }

    public void setPitchTypeId(Long pitchTypeId) {
        this.pitchTypeId = pitchTypeId;
    }

    public Integer getCurrentRuns() {
        return currentRuns == null ? 0 : currentRuns;
    }

    public void setCurrentRuns(Integer currentRuns) {
        this.currentRuns = currentRuns;
    }

    public Integer getCurrentWickets() {
        return currentWickets == null ? 0 : currentWickets;
    }

    public void setCurrentWickets(Integer currentWickets) {
        this.currentWickets = currentWickets;
    }

    public Double getCurrentOvers() {
        return currentOvers == null ? 0.0 : currentOvers;
    }

    public void setCurrentOvers(Double currentOvers) {
        this.currentOvers = currentOvers;
    }

    public Integer getTotalOvers() {
        return totalOvers == null ? 20 : totalOvers;
    }

    public void setTotalOvers(Integer totalOvers) {
        this.totalOvers = totalOvers;
    }

    public String getWeatherCondition() {
        return weatherCondition;
    }

    public void setWeatherCondition(String weatherCondition) {
        this.weatherCondition = weatherCondition;
    }

    public Double getWeatherImpactScore() {
        return weatherImpactScore == null ? 8.0 : weatherImpactScore;
    }

    public void setWeatherImpactScore(Double weatherImpactScore) {
        this.weatherImpactScore = weatherImpactScore;
    }
}
