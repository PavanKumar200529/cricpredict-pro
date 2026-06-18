package com.cricket.analytics.controller;

import com.cricket.analytics.dto.PredictionRequest;
import com.cricket.analytics.dto.PredictionResponse;
import com.cricket.analytics.model.Prediction;
import com.cricket.analytics.repository.PredictionRepository;
import com.cricket.analytics.service.PredictionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/predictions")
@CrossOrigin(origins = "*")
public class PredictionController {

    private final PredictionService predictionService;
    private final PredictionRepository predictionRepository;

    public PredictionController(PredictionService predictionService, PredictionRepository predictionRepository) {
        this.predictionService = predictionService;
        this.predictionRepository = predictionRepository;
    }

    @PostMapping("/predict")
    public ResponseEntity<PredictionResponse> predictScore(@RequestBody PredictionRequest request) {
        PredictionResponse response = predictionService.predictScore(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/history")
    public ResponseEntity<List<Prediction>> getPredictionHistory() {
        List<Prediction> history = predictionRepository.findAllByOrderByTimestampDesc();
        return ResponseEntity.ok(history);
    }
}
