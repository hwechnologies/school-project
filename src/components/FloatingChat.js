import React, { useState } from "react";
import "./FloatingChat.css";

function FloatingChat() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("category");
  const [questions, setQuestions] = useState([]);
  const [answer, setAnswer] = useState("");

  const data = {
    academy: [
      {
        q: "What is ATOM Academy?",
        a: "ATOM Academy is a top coaching institute for IIT-JEE & NEET preparation.",
      },
      {
        q: "Where is it located?",
        a: "We are located in Hyderabad.",
      },
      {
        q: "Do you provide hostel?",
        a: "Yes, we provide safe and secure hostel facilities.",
      },
      {
        q: "Are faculty experienced?",
        a: "Yes, highly experienced faculty are available.",
      },
      {
        q: "Do you provide materials?",
        a: "Yes, we provide complete study materials.",
      },
      {
        q: "Do you conduct tests?",
        a: "Yes, weekly and monthly tests are conducted.",
      },
    ],

    courses: [
      {
        q: "What courses are available?",
        a: "We offer IIT-JEE, NEET, CA, CLAT and more.",
      },
      {
        q: "Duration of courses?",
        a: "Courses range from short-term to long-term programs.",
      },
      {
        q: "Do you offer crash courses?",
        a: "Yes, we offer crash courses.",
      },
      {
        q: "Do you offer online classes?",
        a: "Yes, online & offline both are available.",
      },
      {
        q: "Which stream to choose?",
        a: "MPC for JEE, BiPC for NEET.",
      },
    ],
  };

  return (
    <>
      {/* 🔥 Floating Button */}
      <div className="chat-button" onClick={() => setOpen(!open)}>
        🟢<span>MPS Assistent</span>
      </div>

      {/* 🔥 Popup */}
      {open && (
        <div className="chat-box">

          {/* HEADER */}
          <div className="chat-header">
            Atom Assistant
            <span onClick={() => setOpen(false)}>✖</span>
          </div>

          {/* CATEGORY STEP */}
          {step === "category" && (
            <div className="chat-content">
              <button onClick={() => {
                setQuestions(data.academy);
                setStep("questions");
              }}>
                Queries about Academy
              </button>

              <button onClick={() => {
                setQuestions(data.courses);
                setStep("questions");
              }}>
                Queries about Courses
              </button>

              <button onClick={() => {
                setAnswer("📞 Contact us: +91 XXXXXXXXXX");
                setStep("answer");
              }}>
                Other Queries
              </button>
            </div>
          )}

          {/* QUESTIONS */}
          {step === "questions" && (
            <div className="chat-content">
              <button onClick={() => setStep("category")}>⬅ Back</button>

              {questions.map((item, i) => (
                <button key={i} onClick={() => {
                  setAnswer(item.a);
                  setStep("answer");
                }}>
                  {item.q}
                </button>
              ))}
            </div>
          )}

          {/* ANSWER */}
          {step === "answer" && (
            <div className="chat-content">
              <button onClick={() => setStep("category")}>⬅ Back</button>
              <p>{answer}</p>
            </div>
          )}

        </div>
      )}
    </>
  );
}

export default FloatingChat;