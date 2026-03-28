import React from "react";
import "./DirectorSection.css";

function DirectorSection() {
  return (
    <div className="director-section">

      {/* LEFT SIDE */}
      <div className="director-left">
        <img src="/images/director.png" alt="Director" />

        <h3>Dr. Ravi Kiran</h3>
        <p>
          Ph.D. (IISER, Pune), PDF (USA),<br />
          Research Scientist (China)
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="director-right">
        <h2>Director's Profile</h2>

        <p>
          Dr. Ravi Kiran pursued his Ph.D. at the Indian Institute of Science
          Education and Research (IISER) Pune in collaboration with IIT Madras.
          Later travelled to the United States of America (USA) to undertake
          post-doctoral research.
        </p>

        <p>
          Subsequently, he moved to Shanghai, China, to continue his research
          at the Chinese Academy of Science, where he received the prestigious
          Chinese Government PIFI Award. With over 15 years of broad experience
          in teaching and research at global institutes, he is committed to
          igniting and inspiring young minds.
        </p>

        <p>
          We are ready to share our global knowledge and experience to create
          an environment where students of our academy become true leaders of
          tomorrow.
        </p>
      </div>

    </div>
  );
}

export default DirectorSection;