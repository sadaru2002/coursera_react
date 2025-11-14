import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  const heroStyle = {
    // removed gradient overlay so the hero image displays without tint
    background: `url(${process.env.PUBLIC_URL}/images/hero-garden.jpg) center/cover no-repeat`
  };

  return (
    <div className="landing-page">
      <div className="hero-section" style={heroStyle}>
        <div className="hero-overlay">
          <div className="container">
            <div className="hero-content">
              <h1 className="company-name">Paradise Nursery</h1>
              <p className="company-description">
                Welcome to Paradise Nursery, where green dreams come to life! We are your premier 
                destination for the finest selection of houseplants, bringing nature's beauty 
                directly to your home. Our carefully curated collection features everything from 
                low-maintenance succulents perfect for beginners to exotic tropical plants for 
                the seasoned plant enthusiast. Each plant is lovingly grown and nurtured by our 
                expert horticulturists, ensuring you receive healthy, vibrant plants that will 
                thrive in your space. Transform your living environment into a lush, green 
                paradise with our exceptional plants and expert care guidance.
              </p>
              <Link to="/products" className="btn btn-primary get-started-btn">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
