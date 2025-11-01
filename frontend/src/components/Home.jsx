import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to Typing Speed Test</h1>
        <p>Test your typing speed and accuracy with our interactive typing test.</p>
        <Link to="/test" className="start-button">Start Typing Test</Link>
      </div>
      <div className="features">
        <div className="feature">
          <h3>Real-time Feedback</h3>
          <p>Get instant feedback on your typing accuracy and speed.</p>
        </div>
        <div className="feature">
          <h3>Multiple Texts</h3>
          <p>Choose from various text passages of different difficulties.</p>
        </div>
        <div className="feature">
          <h3>Leaderboard</h3>
          <p>Compete with others and see how you rank.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;