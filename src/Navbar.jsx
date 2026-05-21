import React, { useState } from "react";
import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa";
import { useNavigate, Link, useLocation } from "react-router-dom"; 
import "./Navbar.css";

function Navbar() {
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  
  const token = localStorage.getItem('token');
  const userName = localStorage.getItem('user_name') || 'User';

  return (
    <nav className="navbar">
      {/* 🚀 LOGO AND BRAND NAME () */}
      <div className="nav-logo" onClick={() => navigate('/')}>
        <img src="/icon/axion_logo.png" alt="Logo" />
        <span className="logo-text">Acxiom_LMS</span>
      </div>

      {/* 🌟 CONDITIONAL RENDERING BASE ON AUTHENTICATION */}
      {!token ? (
        <>
          {/* LOGGED OUT STATE:) */}
          <ul className={isMobile ? "nav-links-mobile" : "nav-links"}>
            <li>
              <Link to="/" className={location.pathname === '/' ? 'active' : ''} onClick={() => setIsMobile(false)}>
                Home
              </Link>
            </li>
            <li>
              <a href="#about" onClick={() => setIsMobile(false)}>About Us</a>
            </li>
            <li>
              <a href="#contact" onClick={() => setIsMobile(false)}>Contact</a>
            </li>
            
            {/* Mobile Only Login Button */}
            <li className="mobile-only-auth">
              <button className="login-btn" onClick={() => { navigate('/login'); setIsMobile(false); }}>
                <FaUserCircle className="user-icon" /> Login Account
              </button>
            </li>
          </ul>

          <div className="nav-auth">
            {/* Desktop Only Login Button */}
            <button className="login-btn desktop-auth" onClick={() => navigate('/login')}>
              <FaUserCircle className="user-icon" /> Login Account
            </button>
            
            <button className="mobile-menu-icon" onClick={() => setIsMobile(!isMobile)}>
              {isMobile ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </>
      ) : (
        
        <div className="nav-auth user-profile-display">
          <div className="user-welcome-tag">
            <FaUserCircle className="user-avatar-icon" />
            <span className="welcome-name">{userName}</span>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;