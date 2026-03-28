import React, { useState } from "react";
import "./Faqs.css";
import { FaChevronDown } from "react-icons/fa";

const faqsData = [
  { question: "What is Madhavi Public School?", answer: "Madhavi Public School is a reputed institution providing quality education from LKG to 10th class with a focus on academics, discipline, and overall development." },

  { question: "Where is the school located?", answer: "Madhavi Public School is located in a safe and accessible area with good transport facilities." },

  { question: "What makes your school unique?", answer: "We focus on concept-based learning, individual attention, and a balance between academics and co-curricular activities." },

  { question: "What classes are offered?", answer: "We offer education from LKG to 10th class." },

  { question: "What curriculum do you follow?", answer: "We follow a well-structured curriculum designed to build strong academic foundations and life skills." },

  { question: "Are teachers qualified?", answer: "Yes, our teachers are highly qualified, experienced, and trained in modern teaching methods." },

  { question: "What is the teaching methodology?", answer: "We use activity-based learning, smart classes, and concept-focused teaching." },

  { question: "How can I get admission?", answer: "You can apply through our website enquiry form or visit the school campus." },

  { question: "Is there an entrance test?", answer: "Yes, for certain classes to assess the student’s level." },

  { question: "Do you provide transport facilities?", answer: "Yes, safe and reliable school bus facilities are available." },

  { question: "Are study materials provided?", answer: "Yes, books and learning materials are provided as per the curriculum." },

  { question: "How can I contact the school?", answer: "You can contact us via phone, email, or through the enquiry form on our website." },

  { question: "What are the school timings?", answer: "School timings are usually from morning to afternoon depending on the class." },

  { question: "Do you conduct exams?", answer: "Yes, regular assessments, unit tests, and term exams are conducted." },

  { question: "Do you provide co-curricular activities?", answer: "Yes, we encourage sports, arts, cultural activities, and competitions." },

  { question: "Is there a playground?", answer: "Yes, we have a spacious playground for physical activities and sports." },

  { question: "Are classrooms digitally equipped?", answer: "Yes, we provide smart classrooms for better learning experience." },

  { question: "Do you focus on discipline?", answer: "Yes, discipline and values are an important part of our education system." },

  { question: "Are parents informed about student progress?", answer: "Yes, we provide regular updates and conduct parent-teacher meetings." },

  { question: "Can parents meet teachers?", answer: "Yes, during scheduled parent-teacher meetings." },

  { question: "Do you provide scholarships?", answer: "Scholarships may be provided based on merit and performance." },

  { question: "Are fee payments flexible?", answer: "Yes, we provide convenient and flexible fee payment options." },

  { question: "Do you provide career guidance?", answer: "Yes, especially for higher classes to guide students in future education choices." },

  { question: "Do you conduct extra workshops?", answer: "Yes, we conduct workshops, seminars, and special training programs." },

  { question: "How do you support student well-being?", answer: "We provide a friendly environment, mentoring, and guidance for students." },

  { question: "Is the campus safe?", answer: "Yes, the school campus is safe with proper security measures." },

  { question: "Do you encourage extracurricular participation?", answer: "Yes, students are encouraged to participate in various activities for overall development." },

  { question: "Is individual attention given to students?", answer: "Yes, we ensure personal attention to each student." },

  { question: "Do you celebrate school events?", answer: "Yes, we celebrate annual day, sports day, festivals, and other events." },

  { question: "What is your goal as a school?", answer: "Our goal is to nurture confident, responsible, and knowledgeable individuals ready for future challenges." }
];

function Faqs() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faqs">

      {/* 🔥 TOP BANNER */}
      <div className="faqs-banner">
        <img src="/images/faqs.png" alt="faqs" />
      </div>

      {/* 🔥 FAQ SECTION */}
      <div className="faq-container">
        {faqsData.map((faq, index) => (
          <div key={index} className="faq-item">

            <div className="faq-question" onClick={() => toggleFAQ(index)}>
              <span>{faq.question}</span>
              <FaChevronDown
                className={`arrow ${activeIndex === index ? "rotate" : ""}`}
              />
            </div>

            <div className={`faq-answer ${activeIndex === index ? "show" : ""}`}>
              <p>{faq.answer}</p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Faqs;