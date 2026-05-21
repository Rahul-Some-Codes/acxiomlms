import React from "react";
import "./whychoose.css";
import { FaDatabase, FaShieldAlt, FaCogs, FaClock } from "react-icons/fa"; 

const WhyChoose = () => {
  return (
    <section className="why-section">
      {/* 👑 Branded Title for axcion_LMS */}
      <h1 className="why-title">WHY CHOOSE AXCION LMS</h1>

      {/* underline */}
      <div className="why-underline"></div>

      <div className="why-container">

        {/* LEFT COLUMN */}
        <div className="why-column">
          <div className="why-point">
            <FaCogs className="why-icon" />
            <div>
              <h3>Automated Indexing</h3>
              <p>Generate precise asset serial keys like SC(B/M)000001 instantly based on custom category matrix rules.</p>
            </div>
          </div>

          
          <div className="why-point">
            <FaDatabase className="why-icon" />
            <div>
              <h3>IndexedDB Storage Core</h3>
              <p>High-capacity client-side database engine powered by localForage, allowing massive asset logs and zero-lag query execution.</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="why-column">
          <div className="why-point">
            <FaShieldAlt className="why-icon" />
            <div>
              <h3>Role-Based Gateways</h3>
              <p>Secured session checkpoints distinguishing full Administrative control and Student portal environments.</p>
            </div>
          </div>

          <div className="why-point">
            <FaClock className="why-icon" />
            <div>
              <h3>Real-Time Fine Tracker</h3>
              <p>Seamlessly monitor overdue asset returns, active transaction triggers, and calculated system penalty updates.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChoose;