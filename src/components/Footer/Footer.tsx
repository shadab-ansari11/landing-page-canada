import React from "react";
import "./Footer.css";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <p className="footer-text">
          TrustHaven Accounting and Tax Inc. — Where integrity meets excellence.
          Canada and U.S.A.
        </p>
        <a href="mailto:syed@trusthavencpa.ca" className="footer-link">
          syed@trusthavencpa.ca
        </a>
      </div>
    </footer>
  );
};

export default Footer;
