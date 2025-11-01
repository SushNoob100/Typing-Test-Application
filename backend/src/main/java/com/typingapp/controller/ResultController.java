package com.typingapp.controller;

import com.typingapp.dto.ResultRequest;
import com.typingapp.dto.ResultResponse;
import com.typingapp.service.ResultService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/results")
@CrossOrigin(origins = "http://localhost:3000")
public class ResultController {

    @Autowired
    private ResultService resultService;

    @PostMapping
    public ResponseEntity<ResultResponse> saveResult(@Valid @RequestBody ResultRequest request) {
        ResultResponse response = resultService.saveResult(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/leaderboard")
    public ResponseEntity<List<ResultResponse>> getLeaderboard() {
        List<ResultResponse> leaderboard = resultService.getLeaderboard();
        return ResponseEntity.ok(leaderboard);
    }

    @GetMapping("/user/{userName}")
    public ResponseEntity<List<ResultResponse>> getUserResults(@PathVariable String userName) {
        List<ResultResponse> userResults = resultService.getUserResults(userName);
        return ResponseEntity.ok(userResults);
    }
}