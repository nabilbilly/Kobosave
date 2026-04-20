import React from 'react';

const Footer = ({ setActivePage }) => {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <div className="footer-logo-text">
            Kobo<span>Save</span>
          </div>
          <p className="footer-desc mt-8">
            Ghana's automated round-up savings platform. Works on every phone, every network, with or without internet.
            Saving money — the default.
          </p>
        </div>
        <div>
          <h5>Product</h5>
          <span className="footer-link" onClick={() => setActivePage('howitworks')}>How it works</span>
          <span className="footer-link" onClick={() => setActivePage('channels')}>All channels</span>
          <span className="footer-link" onClick={() => setActivePage('pricing')}>Pricing</span>
          <span className="footer-link">Download app</span>
          <span className="footer-link">Dial *code*1#</span>
        </div>
        <div>
          <h5>Company</h5>
          <span className="footer-link" onClick={() => setActivePage('about')}>About us</span>
          <span className="footer-link" onClick={() => setActivePage('investor')}>Investor brief</span>
          <span className="footer-link" onClick={() => setActivePage('partners')}>Partners</span>
          <span className="footer-link">Blog</span>
          <span className="footer-link" onClick={() => setActivePage('contact')}>Contact</span>
        </div>
        <div>
          <h5>Legal</h5>
          <span className="footer-link">Privacy policy</span>
          <span className="footer-link">Terms of service</span>
          <span className="footer-link">Cookie policy</span>
          <span className="footer-link">Security</span>
          <span className="footer-link">Data deletion</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copy">&copy; 2026 KoboSave Ltd. All rights reserved. Accra, Ghana.</span>
        <div className="footer-trust">
          <span className="trust-badge">Bank of Ghana registered</span>
          <span className="trust-badge">AES-256 encrypted</span>
          <span className="trust-badge">TLS 1.3</span>
          <span className="trust-badge">HMAC-SHA256</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
