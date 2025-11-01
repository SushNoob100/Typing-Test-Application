import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { calculateWPM, calculateAccuracy } from '../utils/typingCalculations';
import './TypingTest.css';
import './TypingTest.css';

const TypingTest = () => {
  const [text, setText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [textId, setTextId] = useState(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRandomText();
  }, []);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      finishTest();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  useEffect(() => {
    if (isActive) {
      const currentWpm = calculateWPM(userInput, startTime);
      const currentAccuracy = calculateAccuracy(text, userInput);
      setWpm(currentWpm);
      setAccuracy(currentAccuracy);
    }
  }, [userInput, text, startTime, isActive]);

  const fetchRandomText = async () => {
    try {
      const response = await api.get('/texts/random');
      setText(response.data.content);
      setTextId(response.data.id);
    } catch (error) {
      console.error('Error fetching text:', error);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    if (!isActive && value.length === 1) {
      setIsActive(true);
      setStartTime(Date.now());
    }
    setUserInput(value);

    if (value.length === text.length) {
      finishTest();
    }
  };

  const finishTest = () => {
    setIsActive(false);
    setIsFinished(true);
    const finalWpm = calculateWPM(userInput, startTime);
    const finalAccuracy = calculateAccuracy(text, userInput);
    setWpm(finalWpm);
    setAccuracy(finalAccuracy);
  };

  const restartTest = () => {
    setUserInput('');
    setTimeLeft(60);
    setIsActive(false);
    setIsFinished(false);
    setStartTime(null);
    setWpm(0);
    setAccuracy(100);
    fetchRandomText();
    inputRef.current.focus();
  };

  const handleSubmit = () => {
    navigate('/results', {
      state: {
        wpm,
        accuracy,
        timeTaken: 60 - timeLeft,
        textId,
        userInput,
        text
      }
    });
  };

  const renderText = () => {
    return text.split('').map((char, index) => {
      let className = '';
      if (index < userInput.length) {
        className = userInput[index] === char ? 'correct' : 'incorrect';
      } else if (index === userInput.length) {
        className = 'current';
      }
      return (
        <span key={index} className={className}>
          {char}
        </span>
      );
    });
  };

  return (
    <div className="typing-test">
      <div className="test-header">
        <div className="stats">
          <div className="stat">Time: {timeLeft}s</div>
          <div className="stat">WPM: {wpm}</div>
          <div className="stat">Accuracy: {accuracy.toFixed(1)}%</div>
        </div>
      </div>
      <div className="text-display">
        {renderText()}
      </div>
      <textarea
        ref={inputRef}
        className="input-area"
        value={userInput}
        onChange={handleInputChange}
        disabled={isFinished}
        placeholder="Start typing here..."
        autoFocus
      />
      <div className="test-controls">
        <button onClick={restartTest} className="restart-button">
          Restart Test
        </button>
        {isFinished && (
          <button onClick={handleSubmit} className="submit-button">
            View Results
          </button>
        )}
      </div>
    </div>
  );
};

export default TypingTest;