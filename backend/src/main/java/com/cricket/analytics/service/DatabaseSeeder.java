package com.cricket.analytics.service;

import com.cricket.analytics.model.*;
import com.cricket.analytics.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private final CountryRepository countryRepository;
    private final PitchTypeRepository pitchTypeRepository;
    private final TeamRepository teamRepository;
    private final StadiumRepository stadiumRepository;
    private final MatchRepository matchRepository;
    private final MatchStatisticsRepository matchStatisticsRepository;
    private final PredictionRepository predictionRepository;
    private final UserRepository userRepository;

    public DatabaseSeeder(CountryRepository countryRepository, PitchTypeRepository pitchTypeRepository,
                          TeamRepository teamRepository, StadiumRepository stadiumRepository,
                          MatchRepository matchRepository, MatchStatisticsRepository matchStatisticsRepository,
                          PredictionRepository predictionRepository, UserRepository userRepository) {
        this.countryRepository = countryRepository;
        this.pitchTypeRepository = pitchTypeRepository;
        this.teamRepository = teamRepository;
        this.stadiumRepository = stadiumRepository;
        this.matchRepository = matchRepository;
        this.matchStatisticsRepository = matchStatisticsRepository;
        this.predictionRepository = predictionRepository;
        this.userRepository = userRepository;
    }

    @Override
    public void run(String... args) {
        seedCountries();
        seedPitchTypes();
        seedTeams();
        seedStadiums();
        seedMatchesAndStatistics();
        seedPredictions();
        seedUsers();
        System.out.println(">>> Cricket Analytics Database Seeding Completed Successfully! <<<");
    }

    private void seedCountries() {
        if (countryRepository.count() == 0) {
            countryRepository.save(new Country("India", "IND"));
            countryRepository.save(new Country("Australia", "AUS"));
            countryRepository.save(new Country("England", "ENG"));
            countryRepository.save(new Country("South Africa", "RSA"));
            countryRepository.save(new Country("New Zealand", "NZ"));
            countryRepository.save(new Country("Pakistan", "PAK"));
            countryRepository.save(new Country("Sri Lanka", "SL"));
            countryRepository.save(new Country("West Indies", "WI"));
            countryRepository.save(new Country("Bangladesh", "BAN"));
            countryRepository.save(new Country("UAE", "UAE"));
        }
    }

    private void seedPitchTypes() {
        if (pitchTypeRepository.count() == 0) {
            pitchTypeRepository.save(new PitchType("Batting Friendly", "Flat surface with high bounce and minimal assistance to bowlers. High scoring matches expected."));
            pitchTypeRepository.save(new PitchType("Bowling Friendly", "Green pitch with seam movement, high moisture, or dry cracks. Assisting spinners and pacers."));
            pitchTypeRepository.save(new PitchType("Pace Friendly", "Hard pitch with cracks and grass coverage offering good carry, swing, and seam to fast bowlers."));
            pitchTypeRepository.save(new PitchType("Spin Friendly", "Dry, dusty surface that crumbles early, offering high turn and low bounce to spin bowlers."));
            pitchTypeRepository.save(new PitchType("Balanced", "Equal opportunities for both batsmen and bowlers. Surface behaves consistently throughout the match."));
        }
    }

    private void seedTeams() {
        if (teamRepository.count() == 0) {
            // Team(name, shortName, logoUrl, iccRank, winPct, averageScore, averageChaseSuccess, battingStr, bowlingStr, matches, wins, losses, form)
            teamRepository.save(new Team("India", "IND", "IND_LOGO", 1, 62.0, 185, 74.0, 92, 88, 120, 78, 42, "W,W,L,W,W,W,W,L,W,W"));
            teamRepository.save(new Team("Australia", "AUS", "AUS_LOGO", 2, 58.0, 178, 65.0, 89, 90, 115, 68, 47, "W,L,W,W,L,W,L,W,W,W"));
            teamRepository.save(new Team("England", "ENG", "ENG_LOGO", 3, 54.0, 182, 68.0, 95, 82, 110, 60, 50, "L,W,W,L,L,W,W,L,W,L"));
            teamRepository.save(new Team("South Africa", "RSA", "RSA_LOGO", 4, 52.0, 174, 55.0, 86, 88, 105, 55, 50, "W,L,W,W,L,L,W,W,L,W"));
            teamRepository.save(new Team("New Zealand", "NZ", "NZ_LOGO", 5, 50.0, 172, 60.0, 85, 85, 108, 54, 54, "W,W,L,L,W,W,L,W,L,L"));
            teamRepository.save(new Team("Pakistan", "PAK", "PAK_LOGO", 6, 48.0, 168, 52.0, 84, 87, 112, 53, 59, "L,W,L,W,W,L,W,L,W,L"));
            teamRepository.save(new Team("Sri Lanka", "SL", "SL_LOGO", 7, 44.0, 162, 48.0, 80, 82, 102, 45, 57, "L,L,W,L,W,L,W,W,L,L"));
            teamRepository.save(new Team("West Indies", "WI", "WI_LOGO", 8, 42.0, 165, 46.0, 88, 78, 98, 41, 57, "W,L,L,W,L,W,L,L,W,L"));
            teamRepository.save(new Team("Bangladesh", "BAN", "BAN_LOGO", 9, 38.0, 155, 40.0, 75, 78, 95, 36, 59, "L,W,L,L,W,L,L,W,L,W"));
            teamRepository.save(new Team("UAE", "UAE", "UAE_LOGO", 10, 30.0, 145, 30.0, 70, 70, 50, 15, 35, "L,L,L,W,L,L,W,L,L,L"));
        }
    }

    private void seedStadiums() {
        if (stadiumRepository.count() == 0) {
            Country india = countryRepository.findByName("India").orElse(null);
            Country england = countryRepository.findByName("England").orElse(null);
            Country australia = countryRepository.findByName("Australia").orElse(null);

            // Stadium(name, city, country, avgFirstInningsScore, avgSecondInningsScore, highestScore, lowestScore, winPctBatFirst, winPctChasing, logoUrl)
            stadiumRepository.save(new Stadium("Wankhede Stadium", "Mumbai", india, 185, 172, 235, 80, 55.0, 45.0, "WANKHEDE_IMAGE"));
            stadiumRepository.save(new Stadium("Lord's", "London", england, 165, 152, 225, 93, 38.0, 62.0, "LORDS_IMAGE"));
            stadiumRepository.save(new Stadium("MCG", "Melbourne", australia, 160, 148, 219, 74, 48.0, 52.0, "MCG_IMAGE"));
            stadiumRepository.save(new Stadium("Eden Gardens", "Kolkata", india, 175, 162, 232, 90, 52.0, 48.0, "EDENGARDENS_IMAGE"));
            stadiumRepository.save(new Stadium("Narendra Modi Stadium", "Ahmedabad", india, 182, 168, 234, 102, 50.0, 50.0, "AHMEDABAD_IMAGE"));
        }
    }

    private void seedMatchesAndStatistics() {
        if (matchRepository.count() == 0) {
            Team india = teamRepository.findByShortName("IND").orElse(null);
            Team australia = teamRepository.findByShortName("AUS").orElse(null);
            Team england = teamRepository.findByShortName("ENG").orElse(null);
            Team newZealand = teamRepository.findByShortName("NZ").orElse(null);
            Stadium wankhede = stadiumRepository.findByName("Wankhede Stadium").orElse(null);
            Stadium mcg = stadiumRepository.findByName("MCG").orElse(null);
            Stadium lords = stadiumRepository.findByName("Lord's").orElse(null);
            PitchType balanced = pitchTypeRepository.findByName("Balanced").orElse(null);
            PitchType battingFriendly = pitchTypeRepository.findByName("Batting Friendly").orElse(null);
            PitchType bowlingFriendly = pitchTypeRepository.findByName("Bowling Friendly").orElse(null);

            // Seed Live Match
            Match liveMatch = new Match(india, australia, wankhede, battingFriendly, "T20", 20, "LIVE", LocalDateTime.now());
            liveMatch.setCurrentInnings(1);
            liveMatch.setCurrentRuns(125);
            liveMatch.setCurrentWickets(3);
            liveMatch.setCurrentOvers(15.2);
            liveMatch.setPowerplayStatus("OFF");
            matchRepository.save(liveMatch);

            // Seed Scheduled Match
            Match scheduledMatch = new Match(england, india, lords, bowlingFriendly, "T20", 20, "SCHEDULED", LocalDateTime.now().plusDays(2));
            matchRepository.save(scheduledMatch);

            // Seed Completed Matches and statistics
            Match historicalMatch1 = new Match(india, australia, wankhede, battingFriendly, "ODI", 50, "COMPLETED", LocalDateTime.now().minusMonths(8));
            matchRepository.save(historicalMatch1);
            matchStatisticsRepository.save(new MatchStatistics(historicalMatch1, 229, 9, 50.0, 129, 10, 34.5, "Bat", india, india, "100 runs"));

            Match historicalMatch2 = new Match(india, england, mcg, balanced, "T20", 20, "COMPLETED", LocalDateTime.now().minusYears(3));
            matchRepository.save(historicalMatch2);
            matchStatisticsRepository.save(new MatchStatistics(historicalMatch2, 168, 6, 20.0, 170, 0, 16.0, "Bowl", england, england, "10 wickets"));

            Match historicalMatch3 = new Match(england, india, lords, bowlingFriendly, "ODI", 50, "COMPLETED", LocalDateTime.now().minusYears(4));
            matchRepository.save(historicalMatch3);
            matchStatisticsRepository.save(new MatchStatistics(historicalMatch3, 259, 10, 50.0, 261, 5, 48.2, "Bat", england, india, "5 wickets"));
        }
    }

    private void seedPredictions() {
        if (predictionRepository.count() == 0) {
            predictionRepository.save(new Prediction(null, "IND vs AUS", "Wankhede Stadium", LocalDateTime.now().minusMinutes(5), "125/3", 15.2, 185, 195, null, null, 88.0, 8.15, 6.0, "LIVE"));
            predictionRepository.save(new Prediction(null, "ENG vs NZ", "MCG, Melbourne", LocalDateTime.now().minusDays(1), "185/4", 20.0, 180, 190, 191, 94.2, 95.0, 9.25, 4.0, "SETTLED"));
            predictionRepository.save(new Prediction(null, "IND vs AUS", "Wankhede Stadium", LocalDateTime.now().minusDays(3), "342/6", 50.0, 335, 345, 338, 98.8, 92.0, 6.84, 9.0, "SETTLED"));
            predictionRepository.save(new Prediction(null, "IND vs SL", "Eden Gardens", LocalDateTime.now().minusDays(5), "295/8", 42.0, 280, 290, 260, 89.5, 85.0, 7.02, 7.0, "RAIN DELAY"));
        }
    }

    private void seedUsers() {
        if (userRepository.count() == 0) {
            // Plain text password for simplicity in dev/testing environment
            userRepository.save(new User("admin", "admin123", "Senior Data Analyst", "ROLE_ADMIN"));
            userRepository.save(new User("analyst", "analyst123", "Sports Commentator", "ROLE_USER"));
        }
    }
}
