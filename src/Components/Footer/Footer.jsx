import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>Snakfire Logo</h3>

        <p className="desc">
          Fueling your healthy lifestyle with the boldest flavors in the country.
          No Maida, No Palm Oil, Just Pure Wellness.
        </p>

        <div className="links">
          <span>Privacy Policy</span>
          <span>Shipping</span>
          <span>Terms</span>
        </div>

        <hr />

        <p className="copy">
          © 2026 Snakfire India. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;