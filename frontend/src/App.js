import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import TypingTest from './components/TypingTest';
import Results from './components/Results';
import Leaderboard from './components/Leaderboard';
import UserStats from './components/UserStats';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/test" element={<TypingTest />} />
            <Route path="/results" element={<Results />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/stats" element={<UserStats />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;