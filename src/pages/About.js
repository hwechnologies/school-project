import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about">

      {/* 🔥 TOP BANNER */}
      <div className="about-banner">
        <img src="/images/about.png" alt="about" />
      </div>

      {/* 🔥 CONTENT SECTION */}
      <div className="about-content">

        {/* LEFT IMAGE */}
        <div className="about-left">
          <img src="/images/boy.png" alt="student" />
        </div>

        {/* RIGHT TEXT */}
        <div className="about-right">
          <h1>About Madhavi Public School</h1>

<p>
  Madhavi Public School is committed to providing quality education from LKG to
  10th class, focusing on strong academic foundations, moral values, and overall
  personality development. Our aim is to create a nurturing and inspiring
  environment where every child can learn, grow, and succeed.
</p>

<p>
  With experienced and dedicated teachers, a well-structured curriculum, and
  modern teaching methods, we ensure that students gain conceptual clarity along
  with practical knowledge. We emphasize activity-based learning, discipline, and
  individual attention to help each student reach their full potential.
</p>

<p>
  At Madhavi Public School, we believe in shaping responsible and confident
  individuals by encouraging creativity, critical thinking, and participation in
  academic as well as co-curricular activities. Our goal is to prepare students
  not just for exams, but for life.
</p>
        </div>

      </div>

    </div>
  );
}

export default About;