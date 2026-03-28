import React from "react";
import "./Methodology.css";

const Methodology = () => {
  return (
    <div
      className="methodology"
      style={{ backgroundImage: "url('/images/back2.png')" }}
    >
      {/* LEFT IMAGE */}
      <div className="method-left">
        <img src="/images/left.png" alt="Method" />
      </div>

      {/* RIGHT CONTENT */}
      <div className="method-right">
        <h2>OUR UNIQUE TEACHING METHODOLOGY</h2>

        <ul>
           <li>
    <strong>Flipped Classroom:</strong> Instructional content is delivered online before class, allowing in-class time for interactive discussions, problem-solving, and hands-on activities.
  </li>
  <li>
    <strong>Inquiry-Based Learning:</strong> Students explore questions and problems, conducting research and experiments to construct their own understanding, fostering curiosity and independent thinking.
  </li>
  <li>
    <strong>Gamification:</strong> Incorporating game elements like points, challenges, and rewards into lessons increases motivation and engagement while making learning enjoyable.
  </li>
  <li>
    <strong>Personalized Learning:</strong> Tailoring instruction to individual student needs, learning styles, and pace ensures that each learner can progress effectively.
  </li>
  <li>
    <strong>Peer Teaching:</strong> Students teach concepts to their classmates, reinforcing their own understanding and promoting collaborative learning.
  </li>
  <li>
    <strong>Technology-Enhanced Learning:</strong> Using AI, virtual reality, or digital tools to create immersive and interactive learning experiences.
  </li>
  <li>
    <strong>Design Thinking in Education:</strong> Encourages students to approach problems creatively, prototype solutions, and iterate based on feedback, fostering innovation and problem-solving skills.
  </li>
        </ul>
      </div>
    </div>
  );
};

export default Methodology;