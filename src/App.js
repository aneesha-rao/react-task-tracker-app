import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import TodoComponent from './components/TodoComponent';

function App() {
  const [activeComponent, setActiveComponent] = useState('todo');

  return (
    <div className="app-container">
      <Header />
      <div className="main-content">
        <Sidebar activeComponent={activeComponent} setActiveComponent={setActiveComponent} />
        <div className="component-area">
          {activeComponent === 'todo' && <TodoComponent />}
          {activeComponent === 'dashboard' && (
            <div className="placeholder">
              <h2>Dashboard</h2>
              <p>Welcome to the Dashboard</p>
            </div>
          )}
          {activeComponent === 'settings' && (
            <div className="placeholder">
              <h2>Settings</h2>
              <p>Manage your application settings</p>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;