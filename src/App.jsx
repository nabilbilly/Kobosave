import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import ChatWidget from './components/ChatWidget';
import Footer from './components/Footer';

// Pages
import Home from './components/pages/Home';
import InvestorBrief from './components/pages/InvestorBrief';
import HowItWorks from './components/pages/HowItWorks';
import AllChannels from './components/pages/AllChannels';
import KofiJourney from './components/pages/KofiJourney';
import Pricing from './components/pages/Pricing';
import Architecture from './components/pages/Architecture';
import Path1 from './components/pages/Path1';
import Path2 from './components/pages/Path2';
import TechStack from './components/pages/TechStack';
import Partners from './components/pages/Partners';
import Support from './components/pages/Support';
import AboutUs from './components/pages/AboutUs';
import Contact from './components/pages/Contact';

const pageTitles = {
  home: 'Home — KoboSave Platform',
  investor: 'Investor Brief — KoboSave',
  howitworks: 'How It Works — KoboSave',
  channels: 'All Channels — KoboSave',
  kofi: "Kofi's Journey — KoboSave",
  pricing: 'Pricing — KoboSave',
  architecture: 'Technical Architecture — KoboSave',
  path1: 'Path 1: MoMo-Dependent — KoboSave',
  path2: 'Path 2: Own Wallet — KoboSave',
  stack: 'Technology Stack — KoboSave',
  partners: 'Partners — KoboSave',
  support: 'Customer Support — KoboSave',
  about: 'About Us — KoboSave',
  contact: 'Contact — KoboSave',
};

function App() {
  const [activePage, setActivePage] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Close sidebar on page change for mobile
    setIsSidebarOpen(false);
  }, [activePage]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home setActivePage={setActivePage} />;
      case 'investor':
        return <InvestorBrief setActivePage={setActivePage} />;
      case 'howitworks':
        return <HowItWorks />;
      case 'channels':
        return <AllChannels />;
      case 'kofi':
        return <KofiJourney />;
      case 'pricing':
        return <Pricing />;
      case 'architecture':
        return <Architecture />;
      case 'path1':
        return <Path1 />;
      case 'path2':
        return <Path2 />;
      case 'stack':
        return <TechStack />;
      case 'partners':
        return <Partners />;
      case 'support':
        return <Support />;
      case 'about':
        return <AboutUs />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="layout">
      <div 
        className={`sidebar-backdrop ${isSidebarOpen ? 'open' : ''}`} 
        onClick={closeSidebar}
      />
      <Sidebar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        isOpen={isSidebarOpen} 
        closeSidebar={closeSidebar}
      />
      <main className="main">
        <Topbar 
          pageTitle={pageTitles[activePage] || 'KoboSave'} 
          setActivePage={setActivePage} 
          toggleSidebar={toggleSidebar}
        />
        <div className="page-container">
          {renderPage()}
        </div>
        <Footer setActivePage={setActivePage} />
      </main>
      <ChatWidget />
    </div>
  );
}


export default App;
