package com.cricket.analytics.controller;

import com.cricket.analytics.dto.DlsRequest;
import com.cricket.analytics.dto.DlsResponse;
import com.cricket.analytics.service.DlsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dls")
@CrossOrigin(origins = "*")
public class DlsController {

    private final DlsService dlsService;

    public DlsController(DlsService dlsService) {
        this.dlsService = dlsService;
    }

    @PostMapping("/calculate")
    public ResponseEntity<DlsResponse> calculateDls(@RequestBody DlsRequest request) {
        DlsResponse response = dlsService.calculateDls(request);
        return ResponseEntity.ok(response);
    }
}
