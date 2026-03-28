import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <>

      {/* 🔥 TOP BANNER (FULL WIDTH) */}
      <div className="contact-banner">
        <img src="/images/contact.png" alt="contact" />
      </div>

      {/* 🔥 CONTACT SECTION */}
      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="contact-left">
          <h1>Get in touch.</h1>

          <p>
            We’re here to help you with admissions, courses, and any queries.
            Reach out to us anytime and our team will assist you.
          </p>

          <div className="contact-info">
            <p><strong>📍 Office</strong><br />Sangareddy, India</p>
            <p><strong>✉ Email Us</strong><br />support@atomacademy.com</p>
            <p><strong>📞 Call Us</strong><br />+91 9876543210</p>
            <p><strong>⏰ Office Hours</strong><br />Mon–Fri: 9:00 AM – 6:00 PM</p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        
      </div>

      {/* 🔥 MAP FULL WIDTH */}
      <div className="map-section">
        <iframe
          src="https://maps.google.com/maps?q=17.385044,78.486671&z=15&output=embed"
          title="map"
        ></iframe>
      </div>

    </>
  );
}

export default Contact;