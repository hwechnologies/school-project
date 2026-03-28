import React from "react";
import "./HostelSection.css";

function HostelSection() {
  return (
    <div className="hostel-section" data-aos="fade-up">

      {/* IMAGES ROW */}
      <div className="hostel-images">
        <img src="/images/activities.png" alt="Hostel1" />
        <img src="/images/dances.png" alt="Hostel2" />
        <img src="/images/sports.png" alt="Hostel3" />
      </div>

      {/* TEXT BELOW */}
      <div className="hostel-text">
        <h2>RESIDENTIAL AND NON-RESIDENTIAL FACILITIES</h2>

        <p>
 * We encourage students to explore their interests and talents through a wide range of clubs and co-curricular activities. From literary, science, and technology clubs to arts, music, and innovation groups, students are given opportunities to learn beyond the classroom and discover their true potential. These platforms help in developing creativity, communication skills, leadership qualities, and teamwork.
</p>

<p>
 * Our school actively promotes cultural programs and events that celebrate diversity, creativity, and tradition. Students participate in music, dance, drama, and various cultural festivals, allowing them to showcase their talents and build confidence. Regular events such as annual day celebrations, talent shows, and inter-house competitions create a vibrant and engaging school environment.
</p>

<p>
 * Sports and competitions are an integral part of student life at our institution. We provide excellent facilities and professional guidance for a variety of indoor and outdoor sports such as cricket, football, basketball, athletics, and more. Through inter-school and intra-school competitions, students develop discipline, resilience, teamwork, and a strong spirit of sportsmanship.
</p>

<p>
 * Field trips and educational events are regularly organized to provide real-world exposure and experiential learning. Visits to museums, industries, historical sites, and educational centers help students connect classroom knowledge with practical experiences, enhancing their understanding and curiosity.
</p>

        
      </div>

    </div>
  );
}

export default HostelSection;
