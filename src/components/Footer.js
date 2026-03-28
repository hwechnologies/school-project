import React from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      {/* LEFT */}
      <div className="footer-left">
        <img src="/images/logo.png" alt="logo" className="footer-logo" />

        <p className="desc">
          
        </p>

        <div className="social">
          <span><FaFacebookF /></span>
          <span><FaInstagram /></span>
          <span><FaTwitter /></span>
          <span><FaYoutube /></span>
        </div>
      </div>

      {/* CENTER */}
      <div className="footer-center">
        <div className="column">
          <h3>About School</h3>
          <p>About Us</p>
          <p>Leadership</p>
          <p>Careers</p>
        </div>

        <div className="column">
          <h3>Support</h3>
          <p>Help Center</p>
          <p>Contact Us</p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="footer-right">
        <h3>Get in touch</h3>
        <p>Email: support@mail.in</p>
        <p>Phone: +91 7234289923</p>
      </div>

    </footer>
  );
}

export default Footer;