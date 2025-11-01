import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Typing Test</Link>
      </div>
      <ul className="navbar-nav">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/test">Take Test</Link></li>
        <li><Link to="/leaderboard">Leaderboard</Link></li>
        <li><Link to="/stats">My Stats</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;