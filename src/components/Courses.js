import React from "react";
import "./Courses.css";

const Courses = () => {
  return (
    <div className="courses">

      {/* LEFT SIDE IMAGE */}
     <div className="courses-left" data-aos="fade-up">
  <div className="left-card">
    <img src="/images/c0.png" alt="School Building" />

    <div className="left-text">
      <h2>Madhavi Public School</h2>
      <p>
        Madhavi Public School focuses on academic excellence, modern learning,
        and holistic student development in a safe environment.
      </p>
    </div>
  </div>
</div>

      {/* RIGHT SIDE IMAGES GRID */}
      <div className="courses-right">

        <div className="image-card" data-aos="fade-up">
          <img src="/images/c1.png" alt="img1" />
          <div className="overlay">
            <h3>Expert Faculty</h3>
            <p>Highly qualified and experienced teachers dedicated to student success.</p>
          </div>
          <h1>High Quality Teachers</h1>
        </div>

        <div className="image-card" data-aos="fade-up">
          <img src="/images/c2.png" alt="img2" />
          <div className="overlay">
            <h3>Smart Classrooms</h3>
            <p>Digitally enabled classrooms that enhance interactive learning.</p>
          </div>
          <h1>Modern Classes</h1>
        </div>

        <div className="image-card" data-aos="fade-up">
          <img src="/images/c3.png" alt="img3" />
          <div className="overlay">
            <h3>Co-Curricular Activities</h3>
            <p>Encouraging creativity through sports, arts, and cultural programs.</p>
          </div>
          <h1>Extra Activities</h1>
        </div>

        <div className="image-card" data-aos="fade-up">
          <img src="/images/c4.png" alt="img4" />
          <div className="overlay">
            <h3>Safe Transport</h3>
            <p>Reliable and secure transportation facilities for students.</p>
          </div>
          <h1>Bus Facility</h1>
        </div>

        <div className="image-card" data-aos="fade-up">
          <img src="/images/c5.png" alt="img5" />
          <div className="overlay">
            <h3>Playground</h3>
            <p>Spacious playground supporting physical fitness and sports activities.</p>
          </div>
          <h1>Efficient Playground</h1>
        </div>

        <div className="image-card" data-aos="fade-up">
          <img src="/images/c6.png" alt="img6" />
          <div className="overlay">
            <h3>Computer Lab</h3>
            <p>Advanced labs to build strong digital and technical skills.</p>
          </div>
          <h1>Computer Learning</h1>
        </div>

      </div>
    </div>
  );
};

export default Courses;