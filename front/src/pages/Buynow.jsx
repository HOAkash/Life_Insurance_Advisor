import React from "react";


function BuyNow() {
  const companies = [
    {
      name: "LIC",
      logo: "lic1.png",
      plan: "New Tech Term",
      details: [
        "Choose between Level Sum Assured and Increasing Sum Assured.",
        "Flexible premium options (Single, Regular, Limited), policy term, and the choice to receive benefits in instalments."
      ],
      link: "https://licindia.in/"
    },
    {
      name: "Bajaj Allianz",
      logo: "bajaj.png",
      plan: "Smart Protect Goal",
      details: [
        "Affordable premiums with flexible coverage options.",
        "Flexible premium options (Single, Regular, Limited), policy term, and the choice to receive benefits in instalments."
      ],
      link: "https://www.bajajallianzlife.com/"
    },
    {
      name: " HDFC Policy",
      logo: "hdfc.jpeg",
      plan: "New Tech Term",
      details: [
        "Choose between Level Sum Assured and Increasing Sum Assured.",
        "Flexible premium options (Single, Regular, Limited), policy term, and the choice to receive benefits in instalments."
      ],
      link: "https://www.hdfclife.com/"
    },
    {
      name: "SBI Life eShield Next",
      logo: "sbi.jpeg",
      plan: "Smart Protect Goal",
      details: [
        "Affordable premiums with flexible coverage options.",
        "Flexible premium options (Single, Regular, Limited), policy term, and the choice to receive benefits in instalments."
      ],
      link: "https://www.sbilife.co.in/"
    }
  ];

  return (
    <div className="buy-now-page">
      {companies.map((company, idx) => (
        <div className="company-card" key={idx}>
          <img src={company.logo} alt={`${company.name} logo`} className="company-logo" />
          <h2>{company.name}'s</h2>
          <h3>{company.plan}</h3>
          <ul>
            {company.details.map((detail, i) => (
              <li key={i}>✔ {detail}</li>
            ))}
          </ul>
          <a href={company.link} target="_blank" rel="noopener noreferrer" className="buy-btn">
            Buy Online →
          </a>
        </div>
      ))}
    </div>
  );
}

export default BuyNow;
