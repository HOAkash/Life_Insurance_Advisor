import React, { useState } from "react";

function Calculator() {
  const [income, setIncome] = useState("");
  const [dependents, setDependents] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Male");
  const [smoker, setSmoker] = useState("No");
  const [married, setMarried] = useState("No");
  const [plan, setPlan] = useState("Basic");
  const [results, setResults] = useState("");

  const calculatePremium = () => {
    if (!income || !age) {
      setResults("⚠️ Please enter your income and age first.");
      return;
    }

    const numericIncome = parseFloat(income);
    const numericDependents = parseInt(dependents || 0, 10);
    const numericAge = parseInt(age, 10);

    
    let suggestedCoverage = numericIncome * 10;

   
    let annualPremium = numericIncome * 0.05;

    if (numericDependents >= 3) {
      annualPremium *= 1.2; 
    }
    if (numericAge > 40) {
      annualPremium *= 1.3; 
    }
    if (smoker === "Yes") {
      annualPremium *= 1.5; 
    }
    if (married === "Yes") {
      annualPremium *= 0.9; 
    }

    if (plan === "Basic") {
      suggestedCoverage *= 0.8;
      annualPremium *= 0.8;    
    } else if (plan === "Premium") {
      suggestedCoverage *= 1.2; 
      annualPremium *= 1.2;    
    }

    const monthlyPremium = (annualPremium / 12).toFixed(2);

    const message = `
    📌 Plan Chosen: ${plan}
    ✅ Suggested Coverage: ₹${suggestedCoverage.toLocaleString()}
    📅 Age: ${numericAge} | Gender: ${gender}
    💰 Annual Premium: ₹${annualPremium.toFixed(2)}
    📆 Monthly Premium: ₹${monthlyPremium}
    👨‍👩‍👧 Dependents: ${numericDependents}
    🚬 Smoker: ${smoker} | 💍 Married: ${married}
    `;

    setResults(message);
  };

  return (
    <div className="calc-page">
      <h1>Premium Calculator</h1>
      <p>Enter your details to estimate your life insurance premium.</p>

      <label>Annual Income (₹):</label>
      <input
        type="number"
        placeholder="Enter your annual income"
        value={income}
        onChange={(e) => setIncome(e.target.value)}
      />

      <label>Age:</label>
      <input
        type="number"
        placeholder="Enter your age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <label>Gender:</label>
      <select value={gender} onChange={(e) => setGender(e.target.value)}>
        <option>Male</option>
        <option>Female</option>
        <option>Other</option>
      </select>

      <label>Number of Dependents:</label>
      <input
        type="number"
        placeholder="e.g., 2"
        value={dependents}
        onChange={(e) => setDependents(e.target.value)}
      />

      <label>Smoker:</label>
      <select value={smoker} onChange={(e) => setSmoker(e.target.value)}>
        <option>No</option>
        <option>Yes</option>
      </select>

      <label>Married:</label>
      <select value={married} onChange={(e) => setMarried(e.target.value)}>
        <option>No</option>
        <option>Yes</option>
      </select>

      <label>Select Plan:</label>
      <select value={plan} onChange={(e) => setPlan(e.target.value)}>
        <option>Basic</option>
        <option>Standard</option>
        <option>Premium</option>
      </select>

      <button onClick={calculatePremium}>Calculate</button>

      <div className="results-box">
        {results &&
          results.split("\n").map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
      </div>
    </div>
  );
}

export default Calculator;
