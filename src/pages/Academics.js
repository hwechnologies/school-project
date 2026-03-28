import React from "react";
import "./Academics.css";

function Academics() {
  return (
    <div className="academics">

      {/* 🔥 TOP IMAGE */}
      <div className="academics-banner">
        <img src="/images/academics.png" alt="academics" />
      </div>

      {/* 🔥 COURSES SECTION */}
      <div className="academics-courses">

        <div className="card">
  <h2>Course Offerings</h2>
  <p>LKG to 10th Standard</p>
  <p>
    We provide a strong academic foundation from LKG to 10th with a well-structured
    curriculum. Our teaching focuses on concept clarity, activity-based learning,
    and overall development to prepare students for higher education and life skills.
  </p>
</div>

<div className="card">
  <h2>Academic Events</h2>
  <p>Workshops, Science Fairs & Cultural Programs</p>
  <p>
    Our school regularly conducts academic and co-curricular events such as science
    exhibitions, annual day celebrations, Olympiads, and workshops. These activities
    enhance creativity, confidence, and practical knowledge among students.
  </p>
</div>

<div className="card">
  <h2>Student Achievements</h2>
  <p>Academic & Extracurricular Excellence</p>
  <p>
    Our students consistently achieve top ranks in academics and actively participate
    in competitions like quizzes, sports, and cultural events. Many have received
    district and state-level recognition for their outstanding performance.
  </p>
</div>

<div className="card">
  <h2>Teacher Qualifications</h2>
  <p>Experienced & Certified Faculty</p>
  <p>
    Our teachers are highly qualified with B.Ed and specialized training in child
    development and modern teaching methodologies. They ensure individual attention,
    continuous assessment, and a supportive learning environment for every student.
  </p>
</div>
      </div>

      {/* 🔥 CERTIFICATIONS SECTION */}
      <div className="certifications">

        <h2 className="cert-title">Certifications & Compliance</h2>

        <div className="cert-box">

          <div className="cert-item">
            <h3>Certificate of Registration (Society/Trust)</h3>
            <p>
              Our institution is officially registered under a recognized
              society/trust, ensuring transparency, accountability, and legal
              compliance in all educational operations.
            </p>
          </div>

          <div className="cert-item">
            <h3>Essentiality Certificate</h3>
            <p>
              Certified by the appropriate authority confirming the need and
              relevance of our institution in providing quality education in the region.
            </p>
          </div>

          <div className="cert-item">
            <h3>Teacher Eligibility & Qualifications</h3>
            <p>
              Our faculty members are highly qualified and meet all required
              eligibility criteria, ensuring the highest standards of teaching
              and student mentorship.
            </p>
          </div>

          <div className="cert-item">
            <h3>Scheme of Management</h3>
            <p>
              The institution follows a well-defined management structure with
              clear governance policies to ensure smooth functioning and academic excellence.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Academics;