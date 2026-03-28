import React from "react";
import "./MapSection.css";

const MapSection = () => {
  return (
   
    <section className="map-section">
      <div className="map-wrapper">

        {/* LEFT BOX */}
        <div className="map-box">
          <h2>Let’s Plan Your Child’s Bright Future</h2>

          <a
            href="https://maps.app.goo.gl/4d9To3M6ivjU2GnF6?g_st=aw"
            target="_blank"
            rel="noreferrer"
          >
            <button>Get Admission Details</button>
          </a>
        </div>

        {/* RIGHT MAP */}
        <div className="map-container">
          <iframe
            src="https://maps.google.com/maps?q=&output=embed"
            loading="lazy"
            allowFullScreen
            title="Google Map"
          ></iframe>
        </div>

      </div>
    </section>
  );
};

export default MapSection;