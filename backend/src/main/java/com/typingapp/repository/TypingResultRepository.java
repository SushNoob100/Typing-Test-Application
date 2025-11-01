package com.typingapp.repository;

import com.typingapp.model.TypingResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TypingResultRepository extends JpaRepository<TypingResult, Long> {

    List<TypingResult> findByUserNameOrderByCreatedAtDesc(String userName);

    @Query("SELECT r FROM TypingResult r ORDER BY r.wpm DESC")
    List<TypingResult> findTop10ByOrderByWpmDesc();
}