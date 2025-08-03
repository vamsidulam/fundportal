import React from 'react';
import './Navbar.css';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate=useNavigate();
    const handlelogout=()=>{
        localStorage.clear();
        navigate('/');
    }
  return (
    <nav className="navbar">
      <div className="logo">FundRaiser Portal</div>
      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/dashboard">Dashboard</a>
        <button onClick={handlelogout} className="logout-btn">Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
