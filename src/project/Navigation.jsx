import React from 'react';
import './navigation.css';

const Navigation = () => {
  return (
    <nav className="navigation">
      <div className="nav-brand">My App</div>
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navigation;