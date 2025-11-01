package com.typingapp.service;

import com.typingapp.model.TextPassage;
import com.typingapp.repository.TextPassageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Random;

@Service
public class TextService {

    @Autowired
    private TextPassageRepository textPassageRepository;

    public TextPassage getRandomText() {
        List<TextPassage> allTexts = textPassageRepository.findAll();
        if (allTexts.isEmpty()) {
            return null;
        }
        Random random = new Random();
        return allTexts.get(random.nextInt(allTexts.size()));
    }

    public List<TextPassage> getAllTexts() {
        return textPassageRepository.findAll();
    }
}