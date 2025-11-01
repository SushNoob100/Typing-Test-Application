package com.typingapp.controller;

import com.typingapp.model.TextPassage;
import com.typingapp.service.TextService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/texts")
@CrossOrigin(origins = "http://localhost:3000")
public class TextController {

    @Autowired
    private TextService textService;

    @GetMapping("/random")
    public ResponseEntity<TextPassage> getRandomText() {
        TextPassage text = textService.getRandomText();
        if (text == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(text);
    }
}