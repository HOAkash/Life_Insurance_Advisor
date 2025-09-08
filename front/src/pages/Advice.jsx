import React, { useState } from "react";

function Advice() {
  const [age, setAge] = useState("");
  const [dependents, setDependents] = useState("");
  const [income, setIncome] = useState("");
  const [health, setHealth] = useState("good");
  const [smoker, setSmoker] = useState("no");
  const [coverageGoal, setCoverageGoal] = useState("");
  const [policyType, setPolicyType] = useState("term");
  const [advice, setAdvice] = useState("");

  const handleAdvice = () => {
    if (!age || !income) {
      setAdvice("⚠️ Please enter your age and annual income.");
      return;
    }

    const numericAge = parseInt(age, 10);
    const numericIncome = parseFloat(income);
    const numericDependents = parseInt(dependents || 0, 10);
    const goalCoverage = parseFloat(coverageGoal || numericIncome * 10);

    let message = "";

    
    if (numericAge < 30) {
      message += "✅ At your age, a **basic term insurance plan** is usually enough.\n\n";
    } else if (numericAge < 50) {
      message += "✅ You should consider **higher coverage** with family protection riders.\n\n";
    } else {
      message += "✅ Look into **retirement-oriented and health-focused insurance plans**.\n\n";
    }

   
    if (numericDependents > 0) {
      message += `👨‍👩‍👧 You have ${numericDependents} dependents — aim for at least **10x your annual income** in coverage.\n\n`;
    } else {
      message += "👤 Since you have no dependents, you can keep your coverage lighter.\n\n";
    }

   
    if (health === "poor") {
      message += "⚕️ Since your health condition is poor, consider **health riders** and expect higher premiums.\n\n";
    }

   
    if (smoker === "yes") {
      message += "🚬 As a smoker, your premiums will be **20-30% higher**. Quitting can save money long-term.\n\n";
    }

   
    if (policyType === "term") {
      message += "📄 You prefer **Term Insurance** — affordable and straightforward.\n\n";
    } else if (policyType === "whole") {
      message += "🏦 You prefer **Whole Life Insurance** — more expensive but builds cash value.\n\n";
    } else {
      message += "💼 You prefer **Retirement Plans** — great for long-term financial security.\n\n";
    }

   
    const estimatedPremium = (numericIncome * 0.05 * (smoker === "yes" ? 1.3 : 1)).toFixed(2);
    message += `💰 Based on your data, your **estimated annual premium** could be around **₹${estimatedPremium}**.\n\n`;

   
    message += `🎯 Your desired coverage goal: **₹${goalCoverage.toLocaleString()}**.`;

    setAdvice(message);
  };

  return (
    <div className="advice-page">
      <h1>Insurance Advice</h1>
      <p>Fill in your details to get personalized recommendations.</p>

      <label>Age:</label>
      <input 
        type="number" 
        placeholder="Enter your age" 
        value={age}
        onChange={(e) => setAge(e.target.value)} 
      />

      <label>Number of Dependents:</label>
      <input 
        type="number" 
        placeholder="e.g., 2" 
        value={dependents}
        onChange={(e) => setDependents(e.target.value)} 
      />

      <label>Annual Income (₹):</label>
      <input 
        type="number" 
        placeholder="Enter your annual income" 
        value={income}
        onChange={(e) => setIncome(e.target.value)} 
      />

      <label>Health Condition:</label>
      <select value={health} onChange={(e) => setHealth(e.target.value)}>
        <option value="good">Good</option>
        <option value="average">Average</option>
        <option value="poor">Poor</option>
      </select>

      <label>Smoker:</label>
      <select value={smoker} onChange={(e) => setSmoker(e.target.value)}>
        <option value="no">No</option>
        <option value="yes">Yes</option>
      </select>

      <label>Coverage Goal (₹):</label>
      <input 
        type="number" 
        placeholder="Enter desired coverage" 
        value={coverageGoal}
        onChange={(e) => setCoverageGoal(e.target.value)} 
      />

      <label>Preferred Policy Type:</label>
      <select value={policyType} onChange={(e) => setPolicyType(e.target.value)}>
        <option value="term">Term Insurance</option>
        <option value="whole">Whole Life</option>
        <option value="retirement">Retirement Plan</option>
      </select>

      <button onClick={handleAdvice}>Get Advice</button>

      <div className="advice-box">
        {advice && advice.split("\n").map((line, idx) => (
          <p key={idx}>{line}</p>
        ))}
      </div>
    </div>
  );
}

export default Advice;
