package com.cricket.analytics.model;

import jakarta.persistence.*;

@Entity
@Table(name = "match_statistics")
public class MatchStatistics {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "match_id", nullable = false)
    private Match match;

    private Integer team1Runs;
    private Integer team1Wickets;
    private Double team1Overs;
    private Integer team2Runs;
    private Integer team2Wickets;
    private Double team2Overs;
    private String tossDecision; // e.g. "Bat", "Bowl"
    @ManyToOne
    @JoinColumn(name = "toss_winner_id")
    private Team tossWinner;
    @ManyToOne
    @JoinColumn(name = "winner_id")
    private Team winner;
    private String margin; // e.g. "100 runs", "5 wickets"

    public MatchStatistics() {}

    public MatchStatistics(Match match, Integer team1Runs, Integer team1Wickets, Double team1Overs, Integer team2Runs, Integer team2Wickets, Double team2Overs, String tossDecision, Team tossWinner, Team winner, String margin) {
        this.match = match;
        this.team1Runs = team1Runs;
        this.team1Wickets = team1Wickets;
        this.team1Overs = team1Overs;
        this.team2Runs = team2Runs;
        this.team2Wickets = team2Wickets;
        this.team2Overs = team2Overs;
        this.tossDecision = tossDecision;
        this.tossWinner = tossWinner;
        this.winner = winner;
        this.margin = margin;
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

    public Integer getTeam1Runs() {
        return team1Runs;
    }

    public void setTeam1Runs(Integer team1Runs) {
        this.team1Runs = team1Runs;
    }

    public Integer getTeam1Wickets() {
        return team1Wickets;
    }

    public void setTeam1Wickets(Integer team1Wickets) {
        this.team1Wickets = team1Wickets;
    }

    public Double getTeam1Overs() {
        return team1Overs;
    }

    public void setTeam1Overs(Double team1Overs) {
        this.team1Overs = team1Overs;
    }

    public Integer getTeam2Runs() {
        return team2Runs;
    }

    public void setTeam2Runs(Integer team2Runs) {
        this.team2Runs = team2Runs;
    }

    public Integer getTeam2Wickets() {
        return team2Wickets;
    }

    public void setTeam2Wickets(Integer team2Wickets) {
        this.team2Wickets = team2Wickets;
    }

    public Double getTeam2Overs() {
        return team2Overs;
    }

    public void setTeam2Overs(Double team2Overs) {
        this.team2Overs = team2Overs;
    }

    public String getTossDecision() {
        return tossDecision;
    }

    public void setTossDecision(String tossDecision) {
        this.tossDecision = tossDecision;
    }

    public Team getTossWinner() {
        return tossWinner;
    }

    public void setTossWinner(Team tossWinner) {
        this.tossWinner = tossWinner;
    }

    public Team getWinner() {
        return winner;
    }

    public void setWinner(Team winner) {
        this.winner = winner;
    }

    public String getMargin() {
        return margin;
    }

    public void setMargin(String margin) {
        this.margin = margin;
    }
}
