import React from "react";
import "./VisionSection.css";

function VisionSection() {
  return (
    <div className="vision-section">

      {/* LEFT SIDE */}
      <div className="vision-left">
        <h2 className="vision-title">OUR VISION</h2>

        <p>
          We foster our students’ love for learning, encourage them to try new and exciting things, and give them a solid foundation to build on.
Our vision is to develop well rounded, confident and responsible individuals who aspire to achieve their full potential. We will do this by providing a welcoming, happy, safe, and supportive learning environment in which everyone is equal and all achievements are celebrated.
We believe that a happy child is a successful one. We are committed to providing a positive, safe and stimulating environment for children to learn, where all are valued. We intend that all children should enjoy their learning, achieve their potential and become independent life-long learners.
Our early learning center exists to provide a safe, developmentally, inclusive environment for toddlers, preschool, kindergarten and school age children.
        </p>

        {/* ✅ ADDED IMAGE (safe) */}
        <img 
          src="/images/vision.png" 
          alt="engineering" 
          className="vision-bottom-img"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="vision-right">

        <div className="vision-image">
          <img src="/images/silentfeatures.png" alt="student" />
        </div>

        <h2 className="features-title">SALIENT FEATURES</h2>

        <ul>
          <li>strong and professional teachers</li>
          <li>Wonderful shortcuts to solve difficult problems</li>
          <li>clear positive philosophy </li>
          <li>Round-the-clock availability for doubt clarification</li>
          <li>environment conducive to learning</li>
          <li>effective student welfare system</li>
          <li>strong organisational framework </li>
          <li>broad, balanced curriculum</li>
          <li>Focused teaching by experts in national syllabus</li>
          <li>meaningful assessment and reporting on student progress support for parent and community participation.</li>
        </ul>

      </div>

    </div>
  );
}

export default VisionSection;