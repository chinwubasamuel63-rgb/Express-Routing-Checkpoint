import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [isAvailable, setIsAvailable] = useState(null); // null means still loading/fetching
  const [errorMessage, setErrorMessage] = useState('');
  const [currentPage, setCurrentPage] = useState('home'); // Simple state tab routing

  useEffect(() => {
    // Contact our Express backend API
    fetch('http://localhost:5000/api/status')
      .then((res) => res.json())
      .then((data) => {
        setIsAvailable(data.available);
        if (!data.available) {
          setErrorMessage(data.message);
        }
      })
      .catch((err) => {
        console.error("Error fetching status:", err);
        setIsAvailable(false);
        setErrorMessage("Could not connect to the backend server. Make sure it's running!");
      });
  }, []);

  // 1. LOADING SCREEN (While waiting for the backend response)
  if (isAvailable === null) {
    return <div className="status-screen">Checking website status...</div>;
  }

  // 2. LOCKED SCREEN (If outside of working hours)
  if (!isAvailable) {
    return (
      <div className="status-screen lock-bg">
        <div className="lock-card">
          <h1>🔒 Service Unavailable</h1>
          <p>{errorMessage}</p>
        </div>
      </div>
    );
  }

  // 3. MAIN WEB APPLICATION (If inside working hours)
  return (
    <div className="app-container">
      <nav className="navbar">
        <button 
          className={currentPage === 'home' ? 'active-btn' : ''} 
          onClick={() => setCurrentPage('home')}
        >
          Home
        </button>
        <button 
          className={currentPage === 'services' ? 'active-btn' : ''} 
          onClick={() => setCurrentPage('services')}
        >
          Our Services
        </button>
        <button 
          className={currentPage === 'contact' ? 'active-btn' : ''} 
          onClick={() => setCurrentPage('contact')}
        >
          Contact Us
        </button>
      </nav>

      <main className="page-content">
        {currentPage === 'home' && (
          <div>
            <h1>Home Page</h1>
            <p>Welcome to our beautiful React application! This content is safely guarded by our Express time-lock middleware.</p>
          </div>
        )}

        {currentPage === 'services' && (
          <div>
            <h1>Our Services</h1>
            <p>We provide standard high-quality engineering services:</p>
            <ul>
              <li>Full-Stack React & Node development</li>
              <li>Custom API Middlewares</li>
              <li>UI/UX Design Implementations</li>
            </ul>
          </div>
        )}

        {currentPage === 'contact' && (
          <div>
            <h1>Contact Us</h1>
            <p>Have questions? Reach out to our team during office hours:</p>
            <p>📧 Email: support@example.com</p>
            <p>📞 Phone: +1 (555) 123-4567</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;