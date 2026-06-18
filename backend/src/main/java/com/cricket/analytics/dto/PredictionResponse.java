package com.cricket.analytics.dto;

public class PredictionResponse {
    private Integer predictedScoreMin;
    private Integer predictedScoreMax;
    private Double confidencePct;
    private Double expectedRunRate;
    private Integer wicketProjection;
    private Double winProbabilityTeam1;
    private Double winProbabilityTeam2;
    private Double currentRunRate;
    private Double weatherImpactScore;
    private Double momentumScore;
    private Double pressureIndex;
    private Double winningOddsTeam1;
    private Double winningOddsTeam2;

    public PredictionResponse() {}

    public PredictionResponse(Integer predictedScoreMin, Integer predictedScoreMax, Double confidencePct, Double expectedRunRate, Integer wicketProjection, Double winProbabilityTeam1, Double winProbabilityTeam2, Double currentRunRate, Double weatherImpactScore, Double momentumScore, Double pressureIndex, Double winningOddsTeam1, Double winningOddsTeam2) {
        this.predictedScoreMin = predictedScoreMin;
        this.predictedScoreMax = predictedScoreMax;
        this.confidencePct = confidencePct;
        this.expectedRunRate = expectedRunRate;
        this.wicketProjection = wicketProjection;
        this.winProbabilityTeam1 = winProbabilityTeam1;
        this.winProbabilityTeam2 = winProbabilityTeam2;
        this.currentRunRate = currentRunRate;
        this.weatherImpactScore = weatherImpactScore;
        this.momentumScore = momentumScore;
        this.pressureIndex = pressureIndex;
        this.winningOddsTeam1 = winningOddsTeam1;
        this.winningOddsTeam2 = winningOddsTeam2;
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

    public Integer getWicketProjection() {
        return wicketProjection;
    }

    public void setWicketProjection(Integer wicketProjection) {
        this.wicketProjection = wicketProjection;
    }

    public Double getWinProbabilityTeam1() {
        return winProbabilityTeam1;
    }

    public void setWinProbabilityTeam1(Double winProbabilityTeam1) {
        this.winProbabilityTeam1 = winProbabilityTeam1;
    }

    public Double getWinProbabilityTeam2() {
        return winProbabilityTeam2;
    }

    public void setWinProbabilityTeam2(Double winProbabilityTeam2) {
        this.winProbabilityTeam2 = winProbabilityTeam2;
    }

    public Double getCurrentRunRate() {
        return currentRunRate;
    }

    public void setCurrentRunRate(Double currentRunRate) {
        this.currentRunRate = currentRunRate;
    }

    public Double getWeatherImpactScore() {
        return weatherImpactScore;
    }

    public void setWeatherImpactScore(Double weatherImpactScore) {
        this.weatherImpactScore = weatherImpactScore;
    }

    public Double getMomentumScore() {
        return momentumScore;
    }

    public void setMomentumScore(Double momentumScore) {
        this.momentumScore = momentumScore;
    }

    public Double getPressureIndex() {
        return pressureIndex;
    }

    public void setPressureIndex(Double pressureIndex) {
        this.pressureIndex = pressureIndex;
    }

    public Double getWinningOddsTeam1() {
        return winningOddsTeam1;
    }

    public void setWinningOddsTeam1(Double winningOddsTeam1) {
        this.winningOddsTeam1 = winningOddsTeam1;
    }

    public Double getWinningOddsTeam2() {
        return winningOddsTeam2;
    }

    public void setWinningOddsTeam2(Double winningOddsTeam2) {
        this.winningOddsTeam2 = winningOddsTeam2;
    }
}
