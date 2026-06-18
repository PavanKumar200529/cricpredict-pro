package com.cricket.analytics.service;

import com.cricket.analytics.dto.DlsRequest;
import com.cricket.analytics.dto.DlsResponse;
import org.springframework.stereotype.Service;

@Service
public class DlsService {

    // Standard DLS Resource lookup table (Overs Remaining in steps of 5, from 0 to 50)
    // and Wickets Lost (0 to 9)
    private static final double[][] RESOURCE_TABLE = {
        // w=0,    w=1,    w=2,    w=3,    w=4,    w=5,    w=6,    w=7,    w=8,    w=9
        { 0.0,   0.0,   0.0,   0.0,   0.0,   0.0,   0.0,   0.0,   0.0,   0.0 }, // U=0
        { 17.2,  16.7,  15.9,  14.8,  13.4,  11.5,   9.2,   6.6,   4.3,   1.8 }, // U=5
        { 32.2,  31.0,  29.1,  26.7,  23.5,  19.6,  15.1,  10.3,   6.3,   2.5 }, // U=10
        { 45.2,  43.2,  40.1,  36.3,  31.3,  25.4,  19.1,  12.5,   7.5,   2.9 }, // U=15
        { 56.6,  53.6,  49.3,  44.0,  37.4,  29.8,  21.9,  14.1,   8.2,   3.1 }, // U=20
        { 66.5,  62.5,  57.1,  50.4,  42.3,  33.2,  24.0,  15.1,   8.6,   3.2 }, // U=25
        { 75.1,  70.1,  63.5,  55.6,  46.1,  35.8,  25.5,  15.8,   8.9,   3.3 }, // U=30
        { 82.5,  76.5,  68.8,  59.8,  49.1,  37.7,  26.6,  16.3,   9.1,   3.3 }, // U=35
        { 88.8,  81.8,  73.1,  63.2,  51.4,  39.1,  27.4,  16.6,   9.2,   3.3 }, // U=40
        { 94.1,  86.1,  76.5,  65.8,  53.1,  40.1,  27.9,  16.8,   9.3,   3.3 }, // U=45
        { 100.0, 90.6,  78.4,  67.3,  56.4,  45.4,  34.4,  24.4,  14.3,   5.3 }  // U=50
    };

    /**
     * Get resource percentage for a given number of overs remaining and wickets lost.
     */
    public double getResourcePercentage(double oversRemaining, int wicketsLost) {
        if (wicketsLost >= 10) {
            return 0.0;
        }
        if (wicketsLost < 0) {
            wicketsLost = 0;
        }
        if (oversRemaining <= 0.0) {
            return 0.0;
        }
        if (oversRemaining >= 50.0) {
            return RESOURCE_TABLE[10][wicketsLost];
        }

        // Perform linear interpolation
        double rawIdx = oversRemaining / 5.0;
        int idx1 = (int) Math.floor(rawIdx);
        int idx2 = idx1 + 1;
        double frac = rawIdx - idx1;

        double r1 = RESOURCE_TABLE[idx1][wicketsLost];
        double r2 = RESOURCE_TABLE[idx2][wicketsLost];

        return r1 + frac * (r2 - r1);
    }

    /**
     * Calculate DLS revised target and resource details.
     */
    public DlsResponse calculateDls(DlsRequest request) {
        int firstInningsScore = request.getFirstInningsScore();
        double firstInningsOversPlayed = request.getFirstInningsOversPlayed();
        int firstInningsWickets = request.getFirstInningsWickets();
        int originalOvers = request.getOriginalOvers();
        int reducedOvers = request.getReducedOvers();
        int secondInningsScore = request.getSecondInningsScore();
        int secondInningsWickets = request.getSecondInningsWickets();
        double secondInningsOversPlayed = request.getSecondInningsOversPlayed();

        // Calculate Team 1 Resources
        // If Team 1 completed their innings, resource used is 100% of their starting overs allotment.
        double startingOversT1 = originalOvers;
        double resourceT1Start = getResourcePercentage(startingOversT1, 0);
        double resourceT1Used = resourceT1Start;

        // If Team 1 innings was interrupted and terminated early
        if (firstInningsOversPlayed < originalOvers && firstInningsWickets < 10) {
            double oversRemainingT1 = originalOvers - firstInningsOversPlayed;
            double resourceT1Left = getResourcePercentage(oversRemainingT1, firstInningsWickets);
            resourceT1Used = resourceT1Start - resourceT1Left;
        }

        // Calculate Team 2 Resources
        double startingOversT2 = reducedOvers;
        double resourceT2Start = getResourcePercentage(startingOversT2, 0);
        double resourceT2Available = resourceT2Start;

        // If Team 2 innings was interrupted
        if (secondInningsOversPlayed > 0 && secondInningsOversPlayed < reducedOvers) {
            // Suppose Team 2's chase was interrupted
            double originalRemaining = reducedOvers - secondInningsOversPlayed;
            double resourceBeforeInterruption = getResourcePercentage(originalRemaining, secondInningsWickets);
            
            // Let's assume a reduction of overs in the second innings
            // If reducedOvers is further reduced, we subtract the resource lost
            // For simple calculator, if they are chasing, we can calculate resources based on final overs available.
        }

        // DLS target calculation
        int revisedTarget = firstInningsScore + 1;
        if (resourceT2Available < resourceT1Used) {
            revisedTarget = (int) Math.floor(firstInningsScore * (resourceT2Available / resourceT1Used)) + 1;
        } else if (resourceT2Available > resourceT1Used) {
            // Standard 50-over total is set to 245, T20 to 160
            double standardTotal = (originalOvers == 20) ? 160.0 : 245.0;
            revisedTarget = (int) Math.floor(firstInningsScore + standardTotal * (resourceT2Available - resourceT1Used) / 100.0) + 1;
        }

        // Calculate runs to win and balls remaining
        int runsToWin = Math.max(0, revisedTarget - secondInningsScore);
        
        // Convert overs (e.g. 5.2) to balls
        int oversPlayedWhole = (int) secondInningsOversPlayed;
        int oversPlayedBalls = (int) Math.round((secondInningsOversPlayed - oversPlayedWhole) * 10);
        int totalBallsPlayed = (oversPlayedWhole * 6) + oversPlayedBalls;
        int totalBallsReduced = reducedOvers * 6;
        int ballsRemaining = Math.max(0, totalBallsReduced - totalBallsPlayed);

        double requiredRunRate = 0.0;
        if (ballsRemaining > 0) {
            requiredRunRate = (runsToWin * 6.0) / ballsRemaining;
        }

        // Recalculate Powerplay Overs
        int powerplayOvers = calculatePowerplay(reducedOvers);

        // Recalculate Bowler Restrictions
        int maxOversPerBowler = Math.max(1, (int) Math.ceil((double) reducedOvers / 5.0));

        return new DlsResponse(
            resourceT1Used,
            resourceT2Available,
            revisedTarget,
            runsToWin,
            ballsRemaining,
            Math.round(requiredRunRate * 100.0) / 100.0,
            powerplayOvers,
            maxOversPerBowler
        );
    }

    /**
     * Compute Powerplay overs dynamically based on total match overs.
     */
    private int calculatePowerplay(int overs) {
        if (overs <= 10) return 3;
        if (overs <= 15) return 5;
        if (overs <= 20) return 6;
        // For ODI (50 overs)
        if (overs >= 50) return 10;
        // General linear fallback
        return Math.max(1, (int) Math.round(overs * 0.3));
    }
}
