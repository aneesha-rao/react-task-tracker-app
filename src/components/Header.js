import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">📋 Task Manager</h1>
        <div className="header-actions">
          <button className="header-btn">Profile</button>
          <button className="header-btn">Logout</button>
        </div>
      </div>
    </header>
  );
}

export default Header;