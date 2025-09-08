import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <header className="hero-section">
        <h1>Welcome to Life Insurance Advisor</h1>
        <p>
          Secure your family’s future with smart insurance planning. 
          Get personalized advice and calculate your premium in just a few clicks.
        </p>
        <button onClick={() => navigate("/advice")}>Get Started</button>
      </header>

      <section className="features">
        <h2>✨ Key Features</h2>
        <div className="feature-list">
          <div className="feature-card">
            <h3>🧑‍💼 Personalized Advice</h3>
            <p>
              Get recommendations based on your age, income, and family needs.
            </p>
          </div>
          <div className="feature-card">
            <h3>💰 Premium Calculator</h3>
            <p>
              Estimate your insurance premium instantly with our simple calculator.
            </p>
          </div>
          <div className="feature-card">
            <h3>📊 Coverage Suggestions</h3>
            <p>
              Find out how much coverage you need to keep your loved ones safe.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Plan Your Insurance?</h2>
        <p>Start with personalized advice or use our premium calculator now.</p>
        <div className="cta-buttons">
          <button onClick={() => navigate("/advice")}>Get Advice</button>
          <button onClick={() => navigate("/calculator")}>Calculate Premium</button>
        </div>
      </section>
    </div>
  );
}

export default Home;
