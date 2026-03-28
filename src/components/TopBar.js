import React from "react";
import "./TopBar.css";

const TopBar = () => {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <span>📞 Contact: +91 98765 43210</span>
        <span>✉️ Email: info@school.com</span>
        <span>ADMISSTIONS OPEN FROM LKG TO 10th</span>
      </div>

      <div className="topbar-right">
        <span className="register">Register Now</span>
      </div>
    </div>
  );
};

export default TopBar;