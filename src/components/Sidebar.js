import React from 'react';
import './Sidebar.css';

function Sidebar({ activeComponent, setActiveComponent }) {
  const menuItems = [
    { id: 'todo', label: '✓ Todo Tasks', icon: '📝' },
    { id: 'dashboard', label: '📊 Dashboard', icon: '📈' },
    { id: 'settings', label: '⚙️ Settings', icon: '🔧' },
  ];

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <ul className="menu-list">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                className={`menu-item ${activeComponent === item.id ? 'active' : ''}`}
                onClick={() => setActiveComponent(item.id)}
              >
                <span className="menu-icon">{item.icon}</span>
                <span className="menu-label">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;