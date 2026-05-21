import React from "react";
import "./Faculty.css";

const Faculty = () => {
  const facultyMembers = [
    {
      name: "Rahul Kumar",
      subject: "Lead Full Stack & LMS Architect",
      desc: "Expert in engineering scalable multi-tenant library engines, token routing gateways, and real-time ledger automations.",
      img: "/faculty/rahul.jpeg",
      link: "https://rahulportfoliotech.netlify.app", 
    },
    {
      name: "Ramjanm Kumar",
      subject: "Database Engineer (IndexedDB Specialist)",
      desc: "Specialized in high-capacity asynchronous browser storage layers, localForage sync patterns, and indexing constraints.",
      img: "/faculty/ramjanm.jpeg",
      link: "#", 
    },
    {
      name: "Pankaj Kumar",
      subject: "Data Structures & Indexing Mentor",
      desc: "Specialist in managing complex serial matrix routing like SC(B/M) and asset verification handshake protocols.",
      img: "/faculty/pankaj.jpeg",
      link: "#",
    },
    {
      name: "Ravi Kumar",
      subject: "Security & Role Gateways Auditor",
      desc: "Expert in session state encryption, administrative permissions defense guards, and transaction ledger logging.",
      img: "/faculty/ravi.jpeg",
      link: "#",
    },
  ];

  return (
    <section className="faculty-section" id="faculty">
      {/* 👑 Axcion LMS Core Engineering Team Title */}
      <h1 className="faculty-title">Our Technical Architects</h1>
      <p className="faculty-subtitle">The engineering minds behind Axcion LMS storage cores and control terminals</p>

      <div className="faculty-wrapper">
        {facultyMembers.map((member, index) => (
          <div className="faculty-card" key={index}>
            <div className="faculty-img-wrapper">
              <img src={member.img} alt={member.name} className="faculty-img" />
            </div>

            <div className="faculty-content">
              <h3>{member.name}</h3>
              {/* Technical Designations mapped here */}
              <h4>{member.subject}</h4>
              <p>{member.desc}</p>

              {/* Portfolio Link Button for Rahul Kumar remains active */}
              {member.link && member.link !== "#" && (
                <a href={member.link} target="_blank" rel="noopener noreferrer" className="faculty-btn">
                  Explore Profile →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Faculty;