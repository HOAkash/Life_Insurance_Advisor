import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Advice from "./pages/Advice.jsx";
import Calculator from "./pages/Calculator.jsx";
import About from "./pages/About.jsx";
import "./Insce.css";
import Buynow from "./pages/Buynow.jsx";
import Account from "./pages/Account.jsx";

function Insce() {
  return (
    <Router>
      <div className="app-shell">
        <Navbar />
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/advice" element={<Advice />} />
            <Route path="/calculator" element={<Calculator />} />
             <Route path="/buynow" element={<Buynow />} />
            <Route path="/about" element={<About />} />
            <Route path="/account" element={<Account/>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default Insce;
