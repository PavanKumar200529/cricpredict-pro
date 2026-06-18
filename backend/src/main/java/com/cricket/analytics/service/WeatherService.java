package com.cricket.analytics.service;

import com.cricket.analytics.model.WeatherReport;
import com.cricket.analytics.repository.WeatherReportRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.Optional;

@Service
public class WeatherService {

    private final WeatherReportRepository weatherReportRepository;
    private final RestTemplate restTemplate;

    @Value("${weather.api.key:}")
    private String apiKey;

    @Value("${weather.api.url:}")
    private String apiUrl;

    public WeatherService(WeatherReportRepository weatherReportRepository) {
        this.weatherReportRepository = weatherReportRepository;
        this.restTemplate = new RestTemplate();
    }

    /**
     * Retrieve weather details for a city, checking cache first, then API, then mock fallback.
     */
    public WeatherReport getWeather(String city) {
        if (city == null || city.trim().isEmpty()) {
            city = "Mumbai";
        }
        city = city.trim();

        // 1. Check database cache (valid for 15 minutes)
        Optional<WeatherReport> cachedReport = weatherReportRepository.findFirstByCityOrderByTimestampDesc(city);
        if (cachedReport.isPresent() && cachedReport.get().getTimestamp().isAfter(LocalDateTime.now().minusMinutes(15))) {
            return cachedReport.get();
        }

        WeatherReport report = null;

        // 2. Try external API if key is present
        if (apiKey != null && !apiKey.trim().isEmpty()) {
            try {
                String url = String.format("%s?q=%s&appid=%s&units=metric", apiUrl, city, apiKey);
                Map<String, Object> response = restTemplate.getForObject(url, Map.class);
                if (response != null) {
                    report = parseApiResponse(city, response);
                }
            } catch (Exception e) {
                // Log exception and fallback to simulation
                System.err.println("Weather API request failed, falling back to simulated data: " + e.getMessage());
            }
        }

        // 3. Fallback to simulated data if API didn't return a report
        if (report == null) {
            report = generateSimulatedWeather(city);
        }

        // 4. Cache and return
        return weatherReportRepository.save(report);
    }

    @SuppressWarnings("unchecked")
    private WeatherReport parseApiResponse(String city, Map<String, Object> apiResponse) {
        Map<String, Object> main = (Map<String, Object>) apiResponse.get("main");
        Map<String, Object> wind = (Map<String, Object>) apiResponse.get("wind");
        Map<String, Object> clouds = (Map<String, Object>) apiResponse.get("clouds");
        java.util.List<Map<String, Object>> weatherList = (java.util.List<Map<String, Object>>) apiResponse.get("weather");

        double temp = main != null && main.get("temp") != null ? ((Number) main.get("temp")).doubleValue() : 25.0;
        double humidity = main != null && main.get("humidity") != null ? ((Number) main.get("humidity")).doubleValue() : 60.0;
        double windSpeed = wind != null && wind.get("speed") != null ? ((Number) wind.get("speed")).doubleValue() * 3.6 : 10.0; // convert m/s to km/h
        double cloudCover = clouds != null && clouds.get("all") != null ? ((Number) clouds.get("all")).doubleValue() : 20.0;
        
        String conditionText = "Clear";
        if (weatherList != null && !weatherList.isEmpty()) {
            conditionText = (String) weatherList.get(0).get("main");
        }

        double rainProb = 0.0;
        if (conditionText.equalsIgnoreCase("Rain") || conditionText.equalsIgnoreCase("Drizzle")) {
            rainProb = 80.0;
        } else if (conditionText.equalsIgnoreCase("Clouds")) {
            rainProb = 20.0;
        }

        return buildWeatherReport(city, temp, humidity, windSpeed, rainProb, cloudCover, conditionText);
    }

    private WeatherReport generateSimulatedWeather(String city) {
        double temp = 25.0;
        double humidity = 55.0;
        double windSpeed = 12.0;
        double rainProb = 10.0;
        double cloudCover = 20.0;
        String condition = "Clear";

        String lowerCity = city.toLowerCase();
        if (lowerCity.contains("london")) {
            temp = 18.0;
            humidity = 78.0;
            windSpeed = 16.0;
            rainProb = 65.0;
            cloudCover = 80.0;
            condition = "Slight Drizzle";
        } else if (lowerCity.contains("melbourne")) {
            temp = 20.0;
            humidity = 62.0;
            windSpeed = 15.0;
            rainProb = 25.0;
            cloudCover = 50.0;
            condition = "Overcast";
        } else if (lowerCity.contains("mumbai")) {
            temp = 29.0;
            humidity = 70.0;
            windSpeed = 12.0;
            rainProb = 15.0;
            cloudCover = 30.0;
            condition = "Humid";
        } else if (lowerCity.contains("sydney")) {
            temp = 22.0;
            humidity = 60.0;
            windSpeed = 14.0;
            rainProb = 20.0;
            cloudCover = 40.0;
            condition = "Partly Cloudy";
        } else if (lowerCity.contains("cape town")) {
            temp = 21.0;
            humidity = 58.0;
            windSpeed = 22.0;
            rainProb = 5.0;
            cloudCover = 10.0;
            condition = "Windy";
        } else if (lowerCity.contains("colombo") || lowerCity.contains("kandy")) {
            temp = 28.0;
            humidity = 82.0;
            windSpeed = 10.0;
            rainProb = 50.0;
            cloudCover = 75.0;
            condition = "Scattered Showers";
        }

        return buildWeatherReport(city, temp, humidity, windSpeed, rainProb, cloudCover, condition);
    }

    private WeatherReport buildWeatherReport(String city, double temp, double humidity, double windSpeed, double rainProb, double cloudCover, String condition) {
        // Calculate Weather Impact Score (Higher is better for batting)
        // High humidity, cloud cover, and rain reduce the score (makes it swing/seam/bowling friendly)
        double baseScore = 9.5;
        
        // Penalize for rain probability
        baseScore -= (rainProb / 100.0) * 4.0;
        
        // Penalize for cloud cover (swing/seam friendly)
        baseScore -= (cloudCover / 100.0) * 1.5;
        
        // Penalize for extreme humidity
        if (humidity > 70.0) {
            baseScore -= ((humidity - 70.0) / 30.0) * 1.0;
        }

        // Keep it in range [1.0, 10.0]
        double impactScore = Math.max(1.0, Math.min(10.0, baseScore));
        
        // Format to 1 decimal place
        impactScore = Math.round(impactScore * 10.0) / 10.0;

        String details;
        if (impactScore >= 8.0) {
            details = "Excellent batting conditions. Minimal swing and dry outfield expected.";
        } else if (impactScore >= 6.0) {
            details = "Balanced conditions. Bowlers may find early swing, but true bounce favors batsmen later.";
        } else if (impactScore >= 4.0) {
            details = "Overcast skies and high humidity. Favorable for swing/seam bowling. Batsmen need caution.";
        } else {
            details = "High risk of precipitation and damp surface. Difficult batting conditions, spinners/pacers likely to dominate.";
        }

        return new WeatherReport(city, temp, humidity, windSpeed, rainProb, cloudCover, condition, impactScore, details);
    }
}
