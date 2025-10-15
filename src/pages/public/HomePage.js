import React from 'react';
import { Link } from 'react-router-dom';
import './PublicStyles.css'; 

const HomePage = () => {
  return (
    <div className="public-container">
      <header className="public-header homepage-header">
        <h1>Welcome to The Coffee Spot</h1>
        <p>Your daily dose of happiness, served in a cup.</p>
        <Link to="/menu" className="btn-primary">
          View Our Menu
        </Link>
      </header>
    </div>
  );
};

export default HomePage;