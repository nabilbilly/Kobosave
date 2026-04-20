import React from 'react';

const Sidebar = ({ activePage, setActivePage, isOpen, closeSidebar }) => {
  const navSections = [
    // ... (rest of navSections remains same)
    {
      label: 'Overview',
      items: [
        {
          id: 'home',
          label: 'Home',
          icon: (
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M2 6l6-4 6 4v8a1 1 0 01-1 1H3a1 1 0 01-1-1V6z" />
            </svg>
          ),
        },
        {
          id: 'investor',
          label: 'Investor brief',
          icon: (
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M2 12l4-4 3 3 5-6" />
              <circle cx="14" cy="5" r="1.5" />
            </svg>
          ),
        },
      ],
    },
    {
      label: 'Product',
      items: [
        {
          id: 'howitworks',
          label: 'How it works',
          icon: (
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="8" cy="8" r="6" />
              <path d="M8 5v3l2 2" />
            </svg>
          ),
        },
        {
          id: 'channels',
          label: 'All channels',
          icon: (
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="3" width="5" height="8" rx="1" />
              <rect x="9" y="3" width="5" height="8" rx="1" />
              <path d="M7 7h2" />
            </svg>
          ),
        },
        {
          id: 'kofi',
          label: "Kofi's journey",
          icon: (
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="8" cy="5" r="2.5" />
              <path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6" />
            </svg>
          ),
        },
        {
          id: 'pricing',
          label: 'Pricing',
          icon: (
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M1 4h14M1 8h14M1 12h14" />
            </svg>
          ),
        },
      ],
    },
    {
      label: 'Technical',
      items: [
        {
          id: 'architecture',
          label: 'Architecture',
          icon: (
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="1" y="1" width="5" height="5" rx="1" />
              <rect x="10" y="1" width="5" height="5" rx="1" />
              <rect x="5.5" y="10" width="5" height="5" rx="1" />
              <path d="M3.5 6v2h9V6M8 12V8" />
            </svg>
          ),
        },
        {
          id: 'path1',
          label: 'Path 1 — MoMo',
          icon: (
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M2 2h4v4H2zM10 2h4v4h-4zM6 10h4v4H6z" />
              <path d="M4 6v2.5a1.5 1.5 0 001.5 1.5H8M12 6v2.5a1.5 1.5 0 01-1.5 1.5H8" />
            </svg>
          ),
        },
        {
          id: 'path2',
          label: 'Path 2 — Own wallet',
          icon: (
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M8 1l2.5 5h5L11 9.5l1.5 5L8 12l-4.5 2.5L5 9.5 .5 6h5z" />
            </svg>
          ),
        },
        {
          id: 'stack',
          label: 'Tech stack',
          icon: (
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <ellipse cx="8" cy="4" rx="6" ry="2" />
              <path d="M2 4v4c0 1.1 2.7 2 6 2s6-.9 6-2V4" />
              <path d="M2 8v4c0 1.1 2.7 2 6 2s6-.9 6-2V8" />
            </svg>
          ),
        },
      ],
    },
    {
      label: 'Business',
      items: [
        {
          id: 'partners',
          label: 'Partners',
          icon: (
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5.5 7.5l1.5 1.5 3-3" />
              <circle cx="8" cy="8" r="6" />
            </svg>
          ),
        },
        {
          id: 'support',
          label: 'Customer support',
          icon: (
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M8 1C4.7 1 2 3.7 2 7c0 2 1 3.8 2.5 4.9V14l2.5-1.5c.3 0 .7.1 1 .1 3.3 0 6-2.7 6-6S11.3 1 8 1z" />
            </svg>
          ),
        },
        {
          id: 'about',
          label: 'About us',
          icon: (
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="8" cy="8" r="6" />
              <path d="M8 7v5M8 5.5v.5" />
            </svg>
          ),
        },
        {
          id: 'contact',
          label: 'Contact',
          icon: (
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M2 3h12v9a1 1 0 01-1 1H3a1 1 0 01-1-1V3z" />
              <path d="M2 3l6 5 6-5" />
            </svg>
          ),
        },
      ],
    },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-logo" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div className="logo-mark">
            <div className="logo-k">K</div>
            <div className="logo-text">
              Kobo<span>Save</span>
            </div>
          </div>
          <div className="logo-sub">Ghana's savings platform</div>
        </div>
        <button 
          className="mobile-toggle" 
          style={{ marginRight: 0 }} 
          onClick={closeSidebar}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      {navSections.map((section) => (
        <div key={section.label} className="nav-section">
          <div className="nav-section-label">{section.label}</div>
          {section.items.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => {
                setActivePage(item.id);
                if (window.innerWidth <= 1024) closeSidebar();
              }}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      ))}

      <div className="sidebar-footer">
        <div className="sidebar-footer-text">
          KoboSave Ltd. &copy; 2026
          <br />
          Ghana FinTech Platform
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

