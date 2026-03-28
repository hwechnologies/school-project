import React, { useState } from "react";
import "./Enquiry.css";

function Enquiry() {
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    email: "",
    city: "",
    className: "",
    message: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Save to backend
      await fetch("http://localhost:5000/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      // WhatsApp number
      const whatsappNumber = "916303880829";

      // Message
      const message = `
📌 New Admission Enquiry - Madhavi Public School

👦 Student Name: ${formData.studentName}
👨‍👩‍👧 Parent Name: ${formData.parentName}
📞 Phone: ${formData.phone}
📧 Email: ${formData.email}
🏙 City: ${formData.city}
🎓 Class: ${formData.className}
💬 Message: ${formData.message}
`;

      // Open WhatsApp
      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank");

      alert("✅ Enquiry submitted successfully!");

    } catch (error) {
      alert("❌ Error submitting enquiry");
    }
  };

  return (
    <>
      {/* TOP IMAGE */}
      <div className="enquiry-banner">
        <img src="/images/enquiry.png" alt="School Enquiry" />
      </div>

      {/* MAIN SECTION */}
      <div className="enquiry-container">

        {/* LEFT - FORM */}
        <div className="enquiry-left">
          <form className="enquiry-right" onSubmit={handleSubmit}>

            <div className="form-row">
              <input
                type="text"
                name="studentName"
                value={formData.studentName}
                onChange={handleChange}
                placeholder="Student Name"
                required
              />
              <input
                type="text"
                name="parentName"
                value={formData.parentName}
                onChange={handleChange}
                placeholder="Parent Name"
                required
              />
            </div>

            <div className="form-row">
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                required
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
              />
            </div>

            <div className="form-row">
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="City"
              />

              {/* UPDATED CLASS DROPDOWN */}
              <select
                name="className"
                value={formData.className}
                onChange={handleChange}
                required
              >
                <option value="">Select Class</option>
                <option>LKG</option>
                <option>UKG</option>
                <option>1st Class</option>
                <option>2nd Class</option>
                <option>3rd Class</option>
                <option>4th Class</option>
                <option>5th Class</option>
                <option>6th Class</option>
                <option>7th Class</option>
                <option>8th Class</option>
                <option>9th Class</option>
                <option>10th Class</option>
              </select>
            </div>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message (Optional)"
            />

            <button type="submit">Submit Admission Enquiry</button>

          </form>
        </div>

        {/* RIGHT - IMAGE */}
        <div className="enquiry-image">
          <img src="/images/en.png" alt="School Students" />
        </div>

      </div>
    </>
  );
}

export default Enquiry;