import React from "react";
import "./Slider.css";

const Slider = () => {
  return (
    <div className="slider">
      <img
        src="/images/sliding1.png"
        alt="banner"
        className="slide-image"
      />

      {/* 🔥 Optional overlay content */}
      <div className="slider-content">
        <h1> </h1>
        <p> </p>
       
      </div>
    </div>
  );
};

export default Slider;