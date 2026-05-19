import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="hive-footer">
      <div className="container">
        <div className="row">
          
          {/* Brand Section */}
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="footer-logo-text mb-3">||| DEEP GUARD</div>
            <p className="fw-bold mb-4">Cloud-Based AI Models | Data Labeling</p>
            <p className="mb-1"><a href="mailto:sales@deepguard.com">sales@deepguard.com</a></p>
            <p><a href="#">Find us on LinkedIn</a></p>
          </div>

          {/* Moderation Suite Section */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="footer-header">MODERATION SUITE</h5>
            <ul className="footer-link-list">
              <li><a href="#">Visual Moderation</a></li>
              <li><a href="#">Text Moderation</a></li>
              <li><a href="#">Deep guard Language Model</a></li>
              <li><a href="#">Audio Moderation</a></li>
              <li><a href="#">CSAM Detection</a></li>
              <li><a href="#">Moderation Dashboard</a></li>
              <li><a href="#">AI-Generated Content Detection</a></li>
            </ul>
          </div>

          {/* Case Studies Section */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="footer-header">CASE STUDIES</h5>
            <ul className="footer-link-list">
              <li><a href="#">Yubo</a></li>
              <li><a href="#">Tango</a></li>
              <li><a href="#">Chatroulette</a></li>
              <li><a href="#">Plato</a></li>
              <li><a href="#">Highrise</a></li>
            </ul>
          </div>

          {/* Nav Links Section */}
          <div className="col-lg-4 col-md-6 mb-4 ps-lg-5">
            <a href="#" className="footer-bold-link">INSIGHTS</a>
            <a href="#" className="footer-bold-link">DOCUMENTATION</a>
            <a href="#" className="footer-bold-link">PRICING</a>
            <a href="#" className="footer-bold-link">ENTERPRISE COMMITMENTS</a>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom d-flex flex-wrap justify-content-between align-items-center">
          <p className="mb-0">© Copyright 2026, Deep Guard</p>
          <div className="d-flex gap-4">
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Ethics Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;