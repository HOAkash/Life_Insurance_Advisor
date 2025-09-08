import React from "react";
import { NavLink } from "react-router-dom";
import "../App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Life Insurance Advisor</h2>
      <ul className="nav-links">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/advice">Advice</NavLink></li>
        <li><NavLink to="/calculator">Calculator</NavLink></li>
         <li><NavLink to="/buynow">Buy Now</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
         <li><NavLink to="/account">Account</NavLink></li>
      </ul>
    </nav>
  );
}

export default Navbar;

















































