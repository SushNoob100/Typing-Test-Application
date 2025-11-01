import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Results.css';
import './Results.css';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { wpm, accuracy, timeTaken, textId, userInput, text } = location.state || {};
  const [userName, setUserName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const correctChars = userInput.split('').filter((char, index) => char === text[index]).length;
  const incorrectChars = userInput.length - correctChars;
  const totalChars = text.length;

  const handleSubmit = async () => {
    if (!userName.trim()) {
      alert('Please enter your name');
      return;
    }

    try {
      await api.post('/results', {
        userName,
        wpm,
        accuracy,
        timeTaken,
        textId
      });
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error saving result:', error);
      alert('Error saving result. Please try again.');
    }
  };

  const takeAnotherTest = () => {
    navigate('/test');
  };

  return (
    <div className="results">
      <h2>Test Results</h2>
      <div className="results-summary">
        <div className="result-item">
          <span className="label">Words Per Minute:</span>
          <span className="value">{wpm}</span>
        </div>
        <div className="result-item">
          <span className="label">Accuracy:</span>
          <span className="value">{accuracy.toFixed(1)}%</span>
        </div>
        <div className="result-item">
          <span className="label">Time Taken:</span>
          <span className="value">{timeTaken} seconds</span>
        </div>
        <div className="result-item">
          <span className="label">Correct Characters:</span>
          <span className="value">{correctChars}</span>
        </div>
        <div className="result-item">
          <span className="label">Incorrect Characters:</span>
          <span className="value">{incorrectChars}</span>
        </div>
        <div className="result-item">
          <span className="label">Total Characters:</span>
          <span className="value">{totalChars}</span>
        </div>
      </div>

      {!isSubmitted ? (
        <div className="save-result">
          <h3>Save Your Result</h3>
          <input
            type="text"
            placeholder="Enter your name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="name-input"
          />
          <button onClick={handleSubmit} className="save-button">
            Save Result
          </button>
        </div>
      ) : (
        <div className="success-message">
          <p>Result saved successfully!</p>
        </div>
      )}

      <button onClick={takeAnotherTest} className="another-test-button">
        Take Another Test
      </button>
    </div>
  );
};

export default Results;