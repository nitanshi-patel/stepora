import React from "react";
import {
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiMapPin,
  FiPhone,
  FiMail,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="stepora-footer">

      <div className="footer-container">

        {/* Brand Information */}
        <div className="footer-brand">
          <img
            src="/images/STEPORA-logo.webp"
            alt="STEPORA"
            className="footer-logo"
          />

          <p>
            Step into confidence with STEPORA.
            Discover footwear that combines comfort,
            quality and everyday style.
          </p>

          <div className="footer-social">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              <FiInstagram />
            </a>

            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
              <FiFacebook />
            </a>

            <a href="https://twitter.com/" target="_blank" rel="noreferrer">
              <FiTwitter />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/men">Men</Link>
          <Link to="/women">Women</Link>
          <Link to="/about">About Us</Link>
        </div>

        {/* Customer Service */}
        <div className="footer-column">
          <h3>Customer Service</h3>

          <Link to="/contact">Contact Us</Link>
          <Link to="/faq">FAQs</Link>
          <Link to="/shipping">Shipping Policy</Link>
          <Link to="/returns">Return Policy</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>

        {/* Contact Information */}
        <div className="footer-column footer-contact">
          <h3>Get In Touch</h3>

          <p>
            <FiMapPin />
            Surat, Gujarat, India
          </p>

          <p>
            <FiPhone />
            +91 98765 43210
          </p>

          <p>
            <FiMail />
            support@stepora.in
          </p>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} STEPORA. All Rights Reserved.
        </p>

        <span>Designed with style. Made for every step.</span>
      </div>

    </footer>
  );
}

export default Footer;