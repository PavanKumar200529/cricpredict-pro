package com.cricket.analytics.dto;

public class DlsResponse {
    private Double resourcePercentage1;
    private Double resourcePercentage2;
    private Integer revisedTarget;
    private Integer runsToWin;
    private Integer ballsRemaining;
    private Double requiredRunRate;
    private Integer powerplayOvers;
    private Integer maxOversPerBowler;

    public DlsResponse() {}

    public DlsResponse(Double resourcePercentage1, Double resourcePercentage2, Integer revisedTarget, Integer runsToWin, Integer ballsRemaining, Double requiredRunRate, Integer powerplayOvers, Integer maxOversPerBowler) {
        this.resourcePercentage1 = resourcePercentage1;
        this.resourcePercentage2 = resourcePercentage2;
        this.revisedTarget = revisedTarget;
        this.runsToWin = runsToWin;
        this.ballsRemaining = ballsRemaining;
        this.requiredRunRate = requiredRunRate;
        this.powerplayOvers = powerplayOvers;
        this.maxOversPerBowler = maxOversPerBowler;
    }

    public Double getResourcePercentage1() {
        return resourcePercentage1;
    }

    public void setResourcePercentage1(Double resourcePercentage1) {
        this.resourcePercentage1 = resourcePercentage1;
    }

    public Double getResourcePercentage2() {
        return resourcePercentage2;
    }

    public void setResourcePercentage2(Double resourcePercentage2) {
        this.resourcePercentage2 = resourcePercentage2;
    }

    public Integer getRevisedTarget() {
        return revisedTarget;
    }

    public void setRevisedTarget(Integer revisedTarget) {
        this.revisedTarget = revisedTarget;
    }

    public Integer getRunsToWin() {
        return runsToWin;
    }

    public void setRunsToWin(Integer runsToWin) {
        this.runsToWin = runsToWin;
    }

    public Integer getBallsRemaining() {
        return ballsRemaining;
    }

    public void setBallsRemaining(Integer ballsRemaining) {
        this.ballsRemaining = ballsRemaining;
    }

    public Double getRequiredRunRate() {
        return requiredRunRate;
    }

    public void setRequiredRunRate(Double requiredRunRate) {
        this.requiredRunRate = requiredRunRate;
    }

    public Integer getPowerplayOvers() {
        return powerplayOvers;
    }

    public void setPowerplayOvers(Integer powerplayOvers) {
        this.powerplayOvers = powerplayOvers;
    }

    public Integer getMaxOversPerBowler() {
        return maxOversPerBowler;
    }

    public void setMaxOversPerBowler(Integer maxOversPerBowler) {
        this.maxOversPerBowler = maxOversPerBowler;
    }
}
