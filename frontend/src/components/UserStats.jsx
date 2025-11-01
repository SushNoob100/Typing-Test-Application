import React, { useState } from 'react';
import api from '../services/api';
import './UserStats.css';
import './UserStats.css';

const UserStats = () => {
  const [userName, setUserName] = useState('');
  const [userResults, setUserResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!userName.trim()) {
      alert('Please enter a username');
      return;
    }

    setLoading(true);
    try {
      const response = await api.get(`/results/user/${userName}`);
      setUserResults(response.data);
      setSearched(true);
    } catch (error) {
      console.error('Error fetching user stats:', error);
      setUserResults([]);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  };

  const calculateAverage = (results, field) => {
    if (results.length === 0) return 0;
    const sum = results.reduce((acc, result) => acc + result[field], 0);
    return (sum / results.length).toFixed(1);
  };

  return (
    <div className="user-stats">
      <h2>User Statistics</h2>
      <div className="search-section">
        <input
          type="text"
          placeholder="Enter username"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          className="username-input"
        />
        <button onClick={handleSearch} className="search-button" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {searched && userResults.length > 0 && (
        <div className="stats-summary">
          <h3>Summary for {userName}</h3>
          <div className="summary-stats">
            <div className="stat">Total Tests: {userResults.length}</div>
            <div className="stat">Average WPM: {calculateAverage(userResults, 'wpm')}</div>
            <div className="stat">Average Accuracy: {calculateAverage(userResults, 'accuracy')}%</div>
          </div>
        </div>
      )}

      {searched && userResults.length > 0 && (
        <div className="results-table">
          <h3>Test History</h3>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>WPM</th>
                <th>Accuracy</th>
                <th>Time Taken</th>
              </tr>
            </thead>
            <tbody>
              {userResults.map((result) => (
                <tr key={result.id}>
                  <td>{new Date(result.createdAt).toLocaleDateString()}</td>
                  <td>{result.wpm}</td>
                  <td>{result.accuracy.toFixed(1)}%</td>
                  <td>{result.timeTaken}s</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {searched && userResults.length === 0 && (
        <p className="no-results">No results found for this user.</p>
      )}
    </div>
  );
};

export default UserStats;