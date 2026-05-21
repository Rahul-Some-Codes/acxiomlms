import React from "react";
import "./Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa"; // प्रोफेशनल सोशल आइकन्स

const Footer = () => {
    return (
        <footer className="main-footer">
            <div className="footer-container">
                {/* 1. About Company Section */}
                <div className="footer-content">
                    <h3 className="footer-logo">axcion_<span>LMS</span></h3>
                    <p>
                        Next-generation library infrastructure and asset management solutions. 
                        Engineered with asynchronous browser cores for modern institutions, creators, and developers.
                    </p>
                    <div className="social-links">
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" title="GitHub"><FaGithub /></a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" title="LinkedIn"><FaLinkedin /></a>
                        <a href="mailto:support@axcionlms.com" title="Email"><FaEnvelope /></a>
                    </div>
                </div>

                {/* 2. Quick Control & System Links */}
                <div className="footer-content">
                    <h4>System Links</h4>
                    <ul>
                        <li><a href="#home">Home Base</a></li>
                        <li><a href="#faculty">Core Architects</a></li>
                        <li><a href="#excursion">System Showcases</a></li>
                        <li><a href="/login">Admin Control</a></li>
                    </ul>
                </div>

                {/* 3. Axcion Corporate HQ Contact Info */}
                <div className="footer-content">
                    <h4>Corporate Office</h4>
                    <p><FaMapMarkerAlt /> <strong>Axcion Tech Labs</strong></p>
                    <p>Plot No. 42, Core IT Block, Sector 62,</p>
                    <p>Noida, Uttar Pradesh - 201301</p>
                    <p style={{ marginTop: "8px" }}><FaPhoneAlt /> +91 7765954194</p>
                    <p><FaEnvelope /> info.axcionlms@gmail.com</p>
                </div>

                {/* 4. Location/Tech Park Map Preview */}
                <div className="footer-content">
                    <h4>HQ Operations Center</h4>
                    <div className="footer-map">
                        {/* Google Maps iframe pointed towards Sector 62, Noida Area */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.4566378411964!2d77.36141367613146!3d28.61608678440049!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce544e31fff91%3A0x6a053c8f8b898a4e!2sSector%2062%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                            width="100%"
                            height="150"
                            style={{ border: 0, borderRadius: "8px" }}
                            allowFullScreen=""
                            loading="lazy"
                            title="Axcion Tech Labs Operations Center"
                        ></iframe>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2026 axcion_LMS Terminal. All Rights Reserved. Architecture Framework by Rahul Kumar</p>
            </div>
        </footer>
    );
};

export default Footer;