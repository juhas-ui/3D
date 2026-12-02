import React from 'react';
import { useStudio } from '../../context/StudioContext';
import '../../styles/navbar.css';

export default function Navbar() {
  const { setCurrentPage } = useStudio();

  return (
    <nav className="navbar-container">
      <div className="navbar-brand" onClick={() => setCurrentPage('home')}>
        ⚡ <span>3D TAILOR</span>
      </div>
      <div className="navbar-links">
        <button onClick={() => setCurrentPage('home')}>Home</button>
        <button onClick={() => setCurrentPage('designer')}>3D Designer</button>
        <button onClick={() => setCurrentPage('dashboard')}>Dashboard</button>
      </div>
      <div className="navbar-auth">
        <button className="btn-login" onClick={() => setCurrentPage('login')}>Login</button>
        <button className="btn-signup" onClick={() => setCurrentPage('signup')}>Sign Up</button>
      </div>
    </nav>
  );
}