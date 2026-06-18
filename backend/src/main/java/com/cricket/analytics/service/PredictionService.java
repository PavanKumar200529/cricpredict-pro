package com.cricket.analytics.service;

import com.cricket.analytics.dto.PredictionRequest;
import com.cricket.analytics.dto.PredictionResponse;
import com.cricket.analytics.model.*;
import com.cricket.analytics.repository.*;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class PredictionService {

    private final TeamRepository teamRepository;
    private final StadiumRepository stadiumRepository;
    private final PitchTypeRepository pitchTypeRepository;
    private final PredictionRepository predictionRepository;

    public PredictionService(TeamRepository teamRepository, StadiumRepository stadiumRepository,
                             PitchTypeRepository pitchTypeRepository, PredictionRepository predictionRepository) {
        this.teamRepository = teamRepository;
        this.stadiumRepository = stadiumRepository;
        this.pitchTypeRepository = pitchTypeRepository;
        this.predictionRepository = predictionRepository;
    }

    /**
     * Compute a detailed live score prediction and store it in the history database.
     */
    public PredictionResponse predictScore(PredictionRequest request) {
        int currentRuns = request.getCurrentRuns();
        int currentWickets = request.getCurrentWickets();
        double currentOvers = request.getCurrentOvers();
        int totalOvers = request.getTotalOvers();

        // 1. Fetch DB Entities with fallbacks
        Optional<Team> team1Opt = request.getTeam1Id() != null ? teamRepository.findById(request.getTeam1Id()) : Optional.empty();
        Optional<Team> team2Opt = request.getTeam2Id() != null ? teamRepository.findById(request.getTeam2Id()) : Optional.empty();
        Optional<Stadium> stadiumOpt = request.getStadiumId() != null ? stadiumRepository.findById(request.getStadiumId()) : Optional.empty();
        Optional<PitchType> pitchTypeOpt = request.getPitchTypeId() != null ? pitchTypeRepository.findById(request.getPitchTypeId()) : Optional.empty();

        int battingStr = team1Opt.map(Team::getBattingStrength).orElse(85);
        int bowlingStr = team2Opt.map(Team::getBowlingStrength).orElse(80);
        int avgVenueScore = totalOvers == 20 ? 
            stadiumOpt.map(Stadium::getAvgFirstInningsScore).orElse(160) : 
            stadiumOpt.map(Stadium::getAvgFirstInningsScore).orElse(250);
        
        // 2. Base calculations
        double currentOversFraction = convertOversToFraction(currentOvers);
        double currentRunRate = currentOversFraction > 0 ? (currentRuns / currentOversFraction) : 6.0;
        double remainingOvers = Math.max(0, totalOvers - currentOversFraction);

        // 3. Compute pitch multiplier
        double pitchModifier = 0.0;
        if (pitchTypeOpt.isPresent()) {
            String pitchName = pitchTypeOpt.get().getName().toLowerCase();
            if (pitchName.contains("batting")) {
                pitchModifier = 0.08;
            } else if (pitchName.contains("bowling")) {
                pitchModifier = -0.08;
            } else if (pitchName.contains("pace")) {
                pitchModifier = -0.03;
            } else if (pitchName.contains("spin")) {
                pitchModifier = -0.02;
            }
        }

        // 4. Compute weather multiplier
        double weatherImpact = request.getWeatherImpactScore();
        double weatherModifier = (weatherImpact - 6.0) * 0.02; // e.g. 8.5/10 adds 5%

        // 5. Blended Projected Run Rate for remaining overs
        // Blend current run rate (weight 0.4), venue average (weight 0.4), and relative strength (weight 0.2)
        double relativeStrength = (double) battingStr / bowlingStr; // centered around 1.0
        double targetVenueCRR = (double) avgVenueScore / totalOvers;
        
        double projectedCRR = (currentRunRate * 0.45) + (targetVenueCRR * 0.45) + (targetVenueCRR * relativeStrength * 0.10);
        
        // Apply pitch, weather modifiers
        projectedCRR = projectedCRR * (1.0 + pitchModifier) * (1.0 + weatherModifier);

        // Apply wickets penalty (more wickets lost = slower scoring)
        double wicketsPct = (double) currentWickets / 10.0;
        double wicketPenalty = 1.0 - Math.pow(wicketsPct, 2) * 0.35; // e.g. at 3 wickets: 0.96. at 8 wickets: 0.77.
        projectedCRR = projectedCRR * wicketPenalty;

        // Ensure run rate is in realistic bounds
        projectedCRR = Math.max(2.0, Math.min(15.0, projectedCRR));

        // 6. Calculate projections
        int projectedScore = (int) Math.round(currentRuns + (projectedCRR * remainingOvers));
        
        // Bounds for T20 vs ODI
        int absoluteMin = currentRuns;
        int absoluteMax = totalOvers * 15; // max 15 RPO
        projectedScore = Math.max(absoluteMin, Math.min(absoluteMax, projectedScore));

        // Confidence calculation: decreases with remaining overs and wickets lost
        double confidence = 100.0 - (remainingOvers * (totalOvers == 20 ? 1.5 : 0.6)) - (currentWickets * 3.5);
        confidence = Math.max(50.0, Math.min(96.0, confidence));

        // Range width based on overs remaining and wickets left
        int rangeOffset = (int) Math.round(remainingOvers * (0.8 + (double) currentWickets / 3.0));
        rangeOffset = Math.max(5, Math.min(40, rangeOffset));

        int minScore = Math.max(absoluteMin, projectedScore - rangeOffset);
        int maxScore = Math.min(absoluteMax, projectedScore + rangeOffset);

        // Wicket projection
        int projectedWickets = currentWickets + (int) Math.round(remainingOvers * (10 - currentWickets) / (remainingOvers + (totalOvers == 20 ? 4.0 : 10.0)));
        projectedWickets = Math.min(10, projectedWickets);

        // 7. Calculate dynamic Win Probability & Odds
        double avgScoreType = totalOvers == 20 ? 160.0 : 250.0;
        double scoreRatio = projectedScore / avgScoreType;
        
        double strengthBase = (double) battingStr / (battingStr + bowlingStr); // e.g. 0.52
        double currentSituationMultiplier = 0.5 + (scoreRatio - 1.0) * 2.0; // e.g. if ratio is 1.1, multiplier is 0.7
        currentSituationMultiplier = Math.max(0.1, Math.min(0.9, currentSituationMultiplier));

        // Adjust for current wickets lost (excessive wickets reduce win prob)
        double wicketAdjustment = (5.0 - currentWickets) * 0.03;

        double winProbT1 = (strengthBase * 0.3 + currentSituationMultiplier * 0.6 + wicketAdjustment) * 100.0;
        winProbT1 = Math.max(5.0, Math.min(95.0, winProbT1));
        double winProbT2 = 100.0 - winProbT1;

        double oddsT1 = 100.0 / winProbT1;
        double oddsT2 = 100.0 / winProbT2;

        // Momentum Score & Pressure Index
        double momentum = 50.0 + (currentRunRate - targetVenueCRR) * 10.0 - (currentWickets * 4.0);
        momentum = Math.max(10.0, Math.min(99.0, momentum));

        double pressure = (currentWickets * 12.0) + (remainingOvers > 0 ? (targetVenueCRR - currentRunRate) * 8.0 : 0.0);
        pressure = Math.max(10.0, Math.min(99.0, pressure));

        // Round all doubles to 1 or 2 decimal places
        confidence = Math.round(confidence * 10.0) / 10.0;
        double expRunRate = Math.round(projectedCRR * 100.0) / 100.0;
        winProbT1 = Math.round(winProbT1 * 10.0) / 10.0;
        winProbT2 = Math.round(winProbT2 * 10.0) / 10.0;
        double crrRounded = Math.round(currentRunRate * 100.0) / 100.0;
        momentum = Math.round(momentum * 10.0) / 10.0;
        pressure = Math.round(pressure * 10.0) / 10.0;
        oddsT1 = Math.round(oddsT1 * 100.0) / 100.0;
        oddsT2 = Math.round(oddsT2 * 100.0) / 100.0;

        // 8. Save prediction log into Database
        String team1Name = team1Opt.map(Team::getName).orElse("Team A");
        String team2Name = team2Opt.map(Team::getName).orElse("Team B");
        String matchName = team1Name + " vs " + team2Name;
        String venueName = stadiumOpt.map(Stadium::getName).orElse("Sandbox Grounds");

        Prediction prediction = new Prediction(
            null,
            matchName,
            venueName,
            LocalDateTime.now(),
            currentRuns + "/" + currentWickets,
            currentOvers,
            minScore,
            maxScore,
            null, // actual score (initially null)
            null, // accuracy (initially null)
            confidence,
            expRunRate,
            (double) projectedWickets,
            "LIVE"
        );
        predictionRepository.save(prediction);

        return new PredictionResponse(
            minScore,
            maxScore,
            confidence,
            expRunRate,
            projectedWickets,
            winProbT1,
            winProbT2,
            crrRounded,
            weatherImpact,
            momentum,
            pressure,
            oddsT1,
            oddsT2
        );
    }

    /**
     * Helper to convert cricket overs notation (e.g. 15.2) to flat decimal overs (e.g. 15.333)
     */
    public double convertOversToFraction(double overs) {
        int whole = (int) overs;
        double fraction = overs - whole;
        int balls = (int) Math.round(fraction * 10);
        return whole + (balls / 6.0);
    }
}
