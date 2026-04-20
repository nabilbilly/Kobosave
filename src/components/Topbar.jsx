import React from 'react';

const Topbar = ({ pageTitle, setActivePage, toggleSidebar }) => {
  return (
    <div className="topbar">
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <button className="mobile-toggle" onClick={toggleSidebar}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div className="topbar-title">{pageTitle}</div>
      </div>
      
      <div className="topbar-actions">
        <button 
          className="btn btn-ghost" 
          onClick={() => setActivePage('support')}
        >
          Support
        </button>
        <button className="btn btn-primary">Get started</button>
      </div>
    </div>
  );
};


export default Topbar;
