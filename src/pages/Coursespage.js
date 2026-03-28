import React from "react";
import "./Coursespage.css";
import {
  FaSchool,
  FaChalkboardTeacher,
  FaLaptopCode,
  FaRunning,
  FaBus,
  FaTrophy,
} from "react-icons/fa";

const Coursespage = () => {
  return (
    <div className="courses">

      {/* LEFT SIDE */}
      <div className="courses-left" data-aos="fade-up">
        <div className="left-card">
          <img src="/images/courses0.png" alt="School" />

          <div className="left-text">
            <h2>Madhavi Public School</h2>
            <p>
              We provide quality education from LKG to 10th class with a strong
              focus on academics, discipline, and overall personality development.
              Our goal is to build confident and responsible students.
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="courses-right">

        <div className="image-card" data-aos="fade-up">
          <img src="/images/courses1.png" alt="LKG UKG" />
          <div className="overlay">
            <FaSchool className="card-icon" />
            <h3>Pre-Primary (LKG & UKG)</h3>
            <p>Fun-based learning with activities and creativity.</p>
          </div>
          <p>Early Learning</p>
        </div>

        <div className="image-card" data-aos="fade-up">
          <img src="/images/courses2.png" alt="Primary" />
          <div className="overlay">
            <FaChalkboardTeacher className="card-icon" />
            <h3>Primary (1st–5th)</h3>
            <p>Strong basics in reading, writing, and concepts.</p>
          </div>
          <p>Primary Classes</p>
        </div>

        <div className="image-card" data-aos="fade-up">
          <img src="/images/courses3.png" alt="High School" />
          <div className="overlay">
            <FaLaptopCode className="card-icon" />
            <h3>High School (6th–10th)</h3>
            <p>Conceptual learning with exam preparation.</p>
          </div>
          <p>Secondary Education</p>
        </div>

        <div className="image-card" data-aos="fade-up">
          <img src="/images/courses4.png" alt="Activities" />
          <div className="overlay">
            <FaRunning className="card-icon" />
            <h3>Co-Curricular Activities</h3>
            <p>Sports, arts, cultural programs & competitions.</p>
          </div>
          <p>Student Activities</p>
        </div>

        <div className="image-card" data-aos="fade-up">
          <img src="/images/courses5.png" alt="Achievements" />
          <div className="overlay">
            <FaTrophy className="card-icon" />
            <h3>Student Achievements</h3>
            <p>Excellent academic and extracurricular results.</p>
          </div>
          <p>Achievements</p>
        </div>

        <div className="image-card" data-aos="fade-up">
          <img src="/images/courses6.png" alt="Transport" />
          <div className="overlay">
            <FaBus className="card-icon" />
            <h3>Safe Transport</h3>
            <p>Secure and reliable bus facilities for students.</p>
          </div>
          <p>Transport Facility</p>
        </div>

      </div>
    </div>
  );
};

export default Coursespage;