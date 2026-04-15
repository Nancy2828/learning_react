import React from "react";
import logo from "../img/logo.png";
import "./Navbar.css";
function Navbar() {
  return (
    <nav className="navbar">
  <div className="logo-container">
    <img src={logo} alt="logo" className="logo" />
    <h2 className="logotext">DataFlow.Ai Platform</h2>
  </div>

  <div className="nav-buttons">
    <button className="login-btn">Login</button>
    <button className="signup-btn">Get Started</button>
  </div>
</nav>
  );
}

export default Navbar;