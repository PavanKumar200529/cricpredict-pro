package com.cricket.analytics.controller;

import com.cricket.analytics.model.WeatherReport;
import com.cricket.analytics.service.WeatherService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/weather")
@CrossOrigin(origins = "*")
public class WeatherController {

    private final WeatherService weatherService;

    public WeatherController(WeatherService weatherService) {
        this.weatherService = weatherService;
    }

    @GetMapping
    public ResponseEntity<WeatherReport> getWeather(@RequestParam(defaultValue = "Mumbai") String city) {
        WeatherReport report = weatherService.getWeather(city);
        return ResponseEntity.ok(report);
    }
}
