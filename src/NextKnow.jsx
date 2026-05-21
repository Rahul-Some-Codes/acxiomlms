import React, { useState, useEffect } from "react";
import "./NextKnow.css";

function NextKnow() {
 
  const text = "Acxiom LMS: Next-gen library infrastructure for modern innovators";

  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // Typing characters
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[index]);
        setIndex(index + 1);
      }, 70); 

      return () => clearTimeout(timeout);
    }

    // When completed → wait → restart
    if (index === text.length) {
      const resetTimeout = setTimeout(() => {
        setDisplayText("");
        setIndex(0);
      }, 3000);

      return () => clearTimeout(resetTimeout);
    }
  }, [index, text]);

  return (
    <section className="nextknow-section">
      <div className="nextknow-container">

        {/* 💻 LEFT CONTENT SIDE */}
        <div className="nk-left">
          <h1 className="nk-title">{displayText}</h1>

          {/* 🎯 Updated according to Axcion Library Management Specifications */}
          <p className="nk-desc">
            Streamline asset discovery, tracking, and allocations. Experience a centralized 
            knowledge core engineered with hardcoded administration validations and dynamic user 
            self-service consoles.
          </p>

          
          <div className="nk-trust-row">
            <div className="trust-item"><span className="trust-icon">📚</span> Asset Registry</div>
            <div className="trust-item"><span className="trust-icon">🔒</span> Role Guard Protected</div>
            <div className="trust-item"><span className="trust-icon">⏳</span> Real-time Fine Ledger</div>
          </div>
        </div>

        {/* 🎨 RIGHT ILLUSTRATION SIDE */}
        <div className="nk-right">
          <img
            src="/icon/school_icon.png"
            alt="Axcion LMS Infrastructure Illustration"
            className="nk-illustration"
          />
        </div>

      </div>
    </section>
  );
}

export default NextKnow;