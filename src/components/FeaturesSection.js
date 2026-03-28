import React from "react";
import "./FeaturesSection.css";

const features = [
  {
    title: "Activity-Based Learning",
    desc: "Activity-based learning in the classroom is a dynamic approach that encourages students to engage actively with the material through hands-on activities and real-world applications. Here are some key points about its implementation",
    img: "/images/activity.png",
  },
  {
    title: "Montessori Inspired",
    desc: "Montessori-inspired education emphasizes hands-on learning, independence, and respect for a child's natural development. It encourages children to take the lead in their learning through self-directed activities and exploration, rather than relying on traditional teacher-led instruction.",
    img: "/images/inividual.png",
  },
  {
    title: "Individual Attention",
    desc: "Personal focus on every student's growth. Individual attention is crucial in education as it allows teachers to tailor their approach to meet the unique needs of each student.",
    img: "/images/indiviusal.png",
  },
  {
    title: "Communication Skills",
    desc: "Mastering communication skills is an ongoing process. By practicing actively and consciously improving verbal, non-verbal, and listening abilities, individuals can significantly enhance overall performance and interpersonal effectiveness.",
    img: "/images/communication.png",
  },
];

const FeaturesSection = () => {
  return (
    <section className="features">
      <h2 data-aos="fade-up">Our Core Strengths</h2>

      <div className="features-grid">
        {features.map((item, index) => (
          <div
            className="feature-card"
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 150}
          >
            <div className="card-inner">
              
              {/* IMAGE */}
              <div className="card-image">
                <img src={item.img} alt={item.title} />
              </div>

              {/* HOVER CONTENT */}
              <div className="card-content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;