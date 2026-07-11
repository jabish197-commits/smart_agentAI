import "./Footer.css";

import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaTwitter,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company */}

        <div className="footer-column">

          <h2 className="footer-logo">
            🛍️ ShopTalk AI
          </h2>

          <p>
            ShopTalk AI is your intelligent shopping assistant.
            Compare prices, search by voice, predict future prices,
            and discover the best online deals instantly.
          </p>

          <div className="social-icons">

            <a href="#"><FaFacebook /></a>

            <a href="#"><FaInstagram /></a>

            <a href="#"><FaTwitter /></a>

            <a href="#"><FaLinkedin /></a>

            <a href="#"><FaGithub /></a>

          </div>

        </div>

        {/* Company Links */}

        <div className="footer-column">

          <h3>Company</h3>

          <ul>

            <li>About Us</li>

            <li>Careers</li>

            <li>Blog</li>

            <li>Press</li>

            <li>Contact</li>

          </ul>

        </div>

        {/* AI Features */}

        <div className="footer-column">

          <h3>AI Features</h3>

          <ul>

            <li>Voice Shopping</li>

            <li>Price Prediction</li>

            <li>Image Search</li>

            <li>Barcode Scanner</li>

            <li>Smart Recommendations</li>

          </ul>

        </div>

        {/* Contact */}

        <div className="footer-column">

          <h3>Contact</h3>

          <p><FaMapMarkerAlt /> Chennai, Tamil Nadu</p>

          <p><FaPhoneAlt /> +91 98765 43210</p>

          <p><FaEnvelope /> support@shoptalkai.com</p>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 ShopTalk AI. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;