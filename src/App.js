import Navbar from "./components/Navbar";
import { useLocation } from "react-router-dom";
import TopBar from "./components/TopBar";
import Slider from "./components/Slider";
import Courses from "./components/Courses";
import Methodology from "./components/Methodology";
import ClassSection from "./components/ClassSection";
import HostelSection from "./components/HostelSection";
import VisionSection from "./components/VisionSection";
import DirectorSection from "./components/DirectorSection";
import FeaturesSection from "./components/FeaturesSection";
import Footer from "./components/Footer";
import MapSection from "./components/MapSection";
/*import FloatingChat from "./components/FloatingChat";  {location.pathname === "/" && <FloatingChat />}*/
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Academics from "./pages/Academics";
import Coursespage from "./pages/Coursespage";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Faqs from "./pages/Faqs";
import Enquiry from "./pages/Enquiry";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

/* ✅ HOME PAGE */
function Home() {
  const location = useLocation();
  useEffect(() => {
  AOS.init({
    duration: 1000,   // animation speed
    once: true        // animate only once
  });
}, []);
  return (
    <>
      <TopBar />
      <Slider />
      <Courses />
      <Methodology />
      <ClassSection />
      <HostelSection />
      <VisionSection />
      <FeaturesSection/>
      <DirectorSection />
      <MapSection /> 
    
    </>
  );
}

/* ✅ MAIN APP */
function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/academics" element={<Academics />} />
         <Route path="/coursespage" element={<Coursespage />} />
         <Route path="/contact" element={<Contact />} />
         <Route path="/about" element={<About />} />
         <Route path="/about" element={<About />} />
         <Route path="/enquiry" element={<Enquiry />} />
         <Route path="/faqs" element={<Faqs />} />

      </Routes>

      <Footer />
    </Router>
  );
}

export default App;