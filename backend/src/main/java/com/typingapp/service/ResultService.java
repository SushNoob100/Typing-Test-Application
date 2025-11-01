package com.typingapp.service;

import com.typingapp.dto.ResultRequest;
import com.typingapp.dto.ResultResponse;
import com.typingapp.model.TypingResult;
import com.typingapp.repository.TypingResultRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ResultService {

    @Autowired
    private TypingResultRepository typingResultRepository;

    public ResultResponse saveResult(ResultRequest request) {
        TypingResult result = new TypingResult();
        result.setUserName(request.getUserName());
        result.setWpm(request.getWpm());
        result.setAccuracy(request.getAccuracy());
        result.setTimeTaken(request.getTimeTaken());
        result.setTextId(request.getTextId());

        TypingResult saved = typingResultRepository.save(result);

        return mapToResponse(saved);
    }

    public List<ResultResponse> getLeaderboard() {
        List<TypingResult> topResults = typingResultRepository.findTop10ByOrderByWpmDesc();
        return topResults.stream()
                .map((TypingResult result) -> mapToResponse(result))
                .collect(Collectors.toList());
    }

    public List<ResultResponse> getUserResults(String userName) {
        List<TypingResult> userResults = typingResultRepository.findByUserNameOrderByCreatedAtDesc(userName);
        return userResults.stream()
                .map((TypingResult result) -> mapToResponse(result))
                .collect(Collectors.toList());
    }

    private ResultResponse mapToResponse(TypingResult result) {
        ResultResponse response = new ResultResponse();
        response.setId(result.getId());
        response.setUserName(result.getUserName());
        response.setWpm(result.getWpm());
        response.setAccuracy(result.getAccuracy());
        response.setTimeTaken(result.getTimeTaken());
        response.setCreatedAt(result.getCreatedAt());
        return response;
    }
}