package com.cricket.analytics.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "weather_reports")
public class WeatherReport {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String city;
    private Double temp; // in Celsius
    private Double humidity; // in %
    private Double windSpeed; // in km/h
    private Double rainProb; // in %
    private Double cloudCover; // in %
    private String conditionText; // e.g. "Sunny", "Overcast"
    private Double impactScore; // e.g. 8.5
    private String details; // text details
    private LocalDateTime timestamp;

    public WeatherReport() {}

    public WeatherReport(String city, Double temp, Double humidity, Double windSpeed, Double rainProb, Double cloudCover, String conditionText, Double impactScore, String details) {
        this.city = city;
        this.temp = temp;
        this.humidity = humidity;
        this.windSpeed = windSpeed;
        this.rainProb = rainProb;
        this.cloudCover = cloudCover;
        this.conditionText = conditionText;
        this.impactScore = impactScore;
        this.details = details;
        this.timestamp = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public Double getTemp() {
        return temp;
    }

    public void setTemp(Double temp) {
        this.temp = temp;
    }

    public Double getHumidity() {
        return humidity;
    }

    public void setHumidity(Double humidity) {
        this.humidity = humidity;
    }

    public Double getWindSpeed() {
        return windSpeed;
    }

    public void setWindSpeed(Double windSpeed) {
        this.windSpeed = windSpeed;
    }

    public Double getRainProb() {
        return rainProb;
    }

    public void setRainProb(Double rainProb) {
        this.rainProb = rainProb;
    }

    public Double getCloudCover() {
        return cloudCover;
    }

    public void setCloudCover(Double cloudCover) {
        this.cloudCover = cloudCover;
    }

    public String getConditionText() {
        return conditionText;
    }

    public void setConditionText(String conditionText) {
        this.conditionText = conditionText;
    }

    public Double getImpactScore() {
        return impactScore;
    }

    public void setImpactScore(Double impactScore) {
        this.impactScore = impactScore;
    }

    public String getDetails() {
        return details;
    }

    public void setDetails(String details) {
        this.details = details;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
}
