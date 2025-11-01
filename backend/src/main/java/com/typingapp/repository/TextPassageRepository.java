package com.typingapp.repository;

import com.typingapp.model.TextPassage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TextPassageRepository extends JpaRepository<TextPassage, Long> {

    List<TextPassage> findByDifficulty(TextPassage.Difficulty difficulty);

    List<TextPassage> findByCategory(String category);
}