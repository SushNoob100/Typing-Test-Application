package com.typingapp.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public class ResultRequest {

    @NotBlank(message = "User name is required")
    private String userName;

    @NotNull(message = "WPM is required")
    @Positive(message = "WPM must be positive")
    private Double wpm;

    @NotNull(message = "Accuracy is required")
    @Positive(message = "Accuracy must be positive")
    private Double accuracy;

    @NotNull(message = "Time taken is required")
    @Positive(message = "Time taken must be positive")
    private Integer timeTaken;

    private Long textId;

    // Getters and setters
    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public Double getWpm() {
        return wpm;
    }

    public void setWpm(Double wpm) {
        this.wpm = wpm;
    }

    public Double getAccuracy() {
        return accuracy;
    }

    public void setAccuracy(Double accuracy) {
        this.accuracy = accuracy;
    }

    public Integer getTimeTaken() {
        return timeTaken;
    }

    public void setTimeTaken(Integer timeTaken) {
        this.timeTaken = timeTaken;
    }

    public Long getTextId() {
        return textId;
    }

    public void setTextId(Long textId) {
        this.textId = textId;
    }
}