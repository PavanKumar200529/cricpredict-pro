package com.cricket.analytics.dto;

public class DlsRequest {
    private Integer firstInningsScore;
    private Integer firstInningsWickets;
    private Double firstInningsOversPlayed;
    private Integer originalOvers;
    private Integer reducedOvers;
    private Integer secondInningsScore;
    private Integer secondInningsWickets;
    private Double secondInningsOversPlayed;

    public DlsRequest() {}

    public Integer getFirstInningsScore() {
        return firstInningsScore == null ? 0 : firstInningsScore;
    }

    public void setFirstInningsScore(Integer firstInningsScore) {
        this.firstInningsScore = firstInningsScore;
    }

    public Integer getFirstInningsWickets() {
        return firstInningsWickets == null ? 0 : firstInningsWickets;
    }

    public void setFirstInningsWickets(Integer firstInningsWickets) {
        this.firstInningsWickets = firstInningsWickets;
    }

    public Double getFirstInningsOversPlayed() {
        return firstInningsOversPlayed == null ? 0.0 : firstInningsOversPlayed;
    }

    public void setFirstInningsOversPlayed(Double firstInningsOversPlayed) {
        this.firstInningsOversPlayed = firstInningsOversPlayed;
    }

    public Integer getOriginalOvers() {
        return originalOvers == null ? 20 : originalOvers;
    }

    public void setOriginalOvers(Integer originalOvers) {
        this.originalOvers = originalOvers;
    }

    public Integer getReducedOvers() {
        return reducedOvers == null ? getOriginalOvers() : reducedOvers;
    }

    public void setReducedOvers(Integer reducedOvers) {
        this.reducedOvers = reducedOvers;
    }

    public Integer getSecondInningsScore() {
        return secondInningsScore == null ? 0 : secondInningsScore;
    }

    public void setSecondInningsScore(Integer secondInningsScore) {
        this.secondInningsScore = secondInningsScore;
    }

    public Integer getSecondInningsWickets() {
        return secondInningsWickets == null ? 0 : secondInningsWickets;
    }

    public void setSecondInningsWickets(Integer secondInningsWickets) {
        this.secondInningsWickets = secondInningsWickets;
    }

    public Double getSecondInningsOversPlayed() {
        return secondInningsOversPlayed == null ? 0.0 : secondInningsOversPlayed;
    }

    public void setSecondInningsOversPlayed(Double secondInningsOversPlayed) {
        this.secondInningsOversPlayed = secondInningsOversPlayed;
    }
}
